#!/usr/bin/env python3
"""Export an animated page to one self-contained HTML file that runs offline.

Usage: python3 export.py <piece folder or its index.html> [-o <output.html>]

Inlines what the page loads from its folder: scripts (<script src>), stylesheets
(<link rel=stylesheet>, @import), fonts and images (CSS url(), <img src/srcset>,
<source>, <video>, <audio>, <link rel=icon>, SVG <image href>), and asset paths
written as whole strings in scripts ('img/a.png', "./media/b.mp3"). Without -o,
it writes <folder name>.html inside the folder, beside index.html.

It stops with an error, and writes nothing, on a remote resource (http, https,
//) or a missing local file, because either would make the exported page
request something or break offline. It can't see what a script builds at
runtime: a path assembled from pieces ('img/' + n + '.png'), a remote URL in a
script, an import inside a module. Check the result in a browser with the
network off.

Python 3.8+ standard library only.
"""
import argparse
import base64
import mimetypes
import re
import sys
from pathlib import Path
from urllib.parse import unquote

MIME = {
    '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf',
    '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
    '.gif': 'image/gif', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon',
    '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg', '.m4a': 'audio/mp4',
    '.mp4': 'video/mp4', '.webm': 'video/webm', '.vtt': 'text/vtt', '.json': 'application/json',
    '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.hdr': 'image/vnd.radiance',
    '.bin': 'application/octet-stream',
}
ASSET_EXT = '|'.join(e[1:] for e in MIME)
REMOTE = re.compile(r'^\s*(?:[a-z][a-z0-9+.-]*:)?//', re.I)
SKIP = re.compile(r'^\s*(?:data:|blob:|#|about:|javascript:|mailto:|tel:|$)', re.I)
ATTR = re.compile(r'''([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?''')
TOKEN = re.compile(r'<!--.*?-->|(<script\b[^>]*>)(.*?)</script\s*>|(<style\b[^>]*>)(.*?)</style\s*>|<[a-zA-Z][^>]*>',
                   re.S | re.I)
CSS_IMPORT = re.compile(r'''@import\s+(?:url\(\s*['"]?([^'")]+?)['"]?\s*\)|['"]([^'"]+)['"])\s*([^;]*);''', re.I)
CSS_URL = re.compile(r'''url\(\s*(['"]?)(.*?)\1\s*\)''', re.I)
JS_PATH = re.compile(r'''(['"`])((?:\.{1,2}/)?[\w\-. /%%]*?\.(?:%s))\1''' % ASSET_EXT, re.I)
MODULE_IMPORT = re.compile(r'''\bimport\s*(?:[\w*{}\s,$]+\s*from\s*)?\(?\s*['"]([^'"]+)['"]''')


class Exporter:
    def __init__(self, page):
        self.page = page.resolve()
        self.root = self.page.parent
        self.top = {p.name for p in self.root.iterdir()}
        self.errors = []
        self.inlined = {}

    def rel(self, path):
        try:
            return str(path.relative_to(self.root))
        except ValueError:
            return str(path)

    def local(self, ref, base, where):
        """The local file a reference points to, or None after recording why it can't be used."""
        if REMOTE.match(ref):
            self.errors.append(f'{where}: remote resource "{ref}". Save a local copy in the piece folder and point to it.')
            return None
        path = (base / unquote(re.split(r'[?#]', ref.strip(), maxsplit=1)[0])).resolve()
        if not path.is_file():
            self.errors.append(f'{where}: missing file "{ref}" (looked for {path}).')
            return None
        self.inlined[self.rel(path)] = path.stat().st_size
        return path

    def uri(self, ref, base, where):
        """A data: URI for a local asset; the reference unchanged when it needs none."""
        if SKIP.match(ref):
            return ref
        path = self.local(ref, base, where)
        if not path:
            return ref
        mime = MIME.get(path.suffix.lower()) or mimetypes.guess_type(path.name)[0] or 'application/octet-stream'
        return f'data:{mime};base64,{base64.b64encode(path.read_bytes()).decode("ascii")}'

    # ---------- CSS ----------
    def css(self, text, base, where, seen=()):
        def imp(m):
            ref, media = m.group(1) or m.group(2), m.group(3).strip()
            path = self.local(ref, base, f'{where} @import')
            if not path:
                return m.group(0)
            if path in seen:
                self.errors.append(f'{where}: @import loop on "{ref}".')
                return ''
            inner = self.css(path.read_text(encoding='utf-8'), path.parent, self.rel(path), seen + (path,))
            return f'@media {media}{{\n{inner}\n}}' if media else inner
        text = CSS_IMPORT.sub(imp, re.sub(r'/\*.*?\*/', '', text, flags=re.S))   # comments go
        return CSS_URL.sub(lambda m: f'url({m.group(1)}{self.uri(m.group(2), base, where)}{m.group(1)})', text)

    # ---------- JavaScript ----------
    def js(self, text, where):
        """Inlines string literals that are paths to local assets. Scripts resolve them from the page,
        so a string counts as a path when it starts with ./ or ../, or with a file or folder at the
        top of the piece folder ("img/a.png" when img/ exists)."""
        def lit(m):
            q, ref = m.group(1), m.group(2)
            if not (ref.startswith(('./', '../')) or ref.split('/', 1)[0] in self.top):
                return m.group(0)
            return q + self.uri(ref, self.root, f'{where}, the string "{ref}"') + q
        return JS_PATH.sub(lit, text)

    @staticmethod
    def script_safe(text):
        return re.sub(r'</(script)', r'<\\/\1', text, flags=re.I).replace('<!--', '<\\!--')

    # ---------- HTML ----------
    @staticmethod
    def attrs(tag):
        body = re.sub(r'^<[^\s>/]+|/?>$', '', tag)
        return {m.group(1).lower(): next((g for g in m.groups()[1:] if g is not None), '')
                for m in ATTR.finditer(body)}

    @staticmethod
    def set_attr(tag, name, value):
        pat = re.compile(r'''(\s%s\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)''' % re.escape(name), re.I)
        return pat.sub(lambda m: f'{m.group(1)}"{value}"', tag, count=1)

    def script(self, open_tag, body, where):
        a = self.attrs(open_tag)
        module = a.get('type', '').lower() == 'module'
        if 'src' in a and not SKIP.match(a['src']):
            if 'defer' in a or 'async' in a:
                self.errors.append(f'{where}: <script src="{a["src"]}"> has defer or async, which an inline script '
                                   'ignores; load it without them, at the end of <body>.')
            path = self.local(a['src'], self.root, where)
            if not path:
                return f'{open_tag}{body}</script>'
            where, body = self.rel(path), path.read_text(encoding='utf-8')
            open_tag = re.sub(r'''\ssrc\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)''', '', open_tag, count=1, flags=re.I)
        if module:
            for ref in MODULE_IMPORT.findall(body):
                self.errors.append(f'{where}: the module imports "{ref}", which an exported page can\'t follow; '
                                   'load the library as a classic script that sets a global.')
        return f'{open_tag}\n{self.script_safe(self.js(body, where))}\n</script>'

    def tag(self, tag, where):
        name = re.match(r'<([a-zA-Z][\w:-]*)', tag).group(1).lower()
        a = self.attrs(tag)
        if name == 'link':
            rel, href = set(a.get('rel', '').lower().split()), a.get('href', '')
            if 'stylesheet' in rel and not SKIP.match(href):
                path = self.local(href, self.root, where)
                if not path:
                    return tag
                css = self.css(path.read_text(encoding='utf-8'), path.parent, self.rel(path))
                media = f' media="{a["media"]}"' if a.get('media') else ''
                return '<style%s>\n%s\n</style>' % (media, re.sub(r'</(style)', r'<\\/\1', css, flags=re.I))
            if rel & {'preconnect', 'dns-prefetch', 'preload', 'prefetch', 'modulepreload'}:
                if REMOTE.match(href):
                    self.errors.append(f'{where}: <link rel="{a["rel"]}" href="{href}"> contacts a remote server; remove it.')
                    return tag
                return ''   # a hint for a local file: the file is inlined anyway
            if rel & {'icon', 'apple-touch-icon', 'manifest'}:
                return self.set_attr(tag, 'href', self.uri(href, self.root, where))
            if REMOTE.match(href):
                self.errors.append(f'{where}: <link rel="{a.get("rel", "")}" href="{href}"> points to a remote server.')
            return tag
        if name in ('img', 'source', 'video', 'audio', 'track', 'embed', 'input'):
            for attr in ('src', 'poster'):
                if attr in a:
                    tag = self.set_attr(tag, attr, self.uri(a[attr], self.root, where))
            if a.get('srcset'):
                cands = []
                for cand in a['srcset'].split(','):
                    bits = cand.split()
                    if bits:
                        cands.append(' '.join([self.uri(bits[0], self.root, where)] + bits[1:]))
                tag = self.set_attr(tag, 'srcset', ', '.join(cands))
        elif name == 'image':
            for attr in ('href', 'xlink:href'):
                if attr in a:
                    tag = self.set_attr(tag, attr, self.uri(a[attr], self.root, where))
        elif name == 'use':
            for attr in ('href', 'xlink:href'):
                if not SKIP.match(a.get(attr, '')):
                    self.errors.append(f'{where}: <use {attr}="{a[attr]}"> points to another file; put the symbol in the page.')
        elif name in ('iframe', 'frame', 'object'):
            ref = a.get('src') or a.get('data') or ''
            if not SKIP.match(ref):
                self.errors.append(f'{where}: <{name}> loads "{ref}"; an exported page holds one document only.')
        if 'url(' in a.get('style', ''):
            tag = self.set_attr(tag, 'style', self.css(a['style'], self.root, where).replace('"', "'"))
        return tag

    def run(self):
        html = self.page.read_text(encoding='utf-8')
        out, pos = [], 0
        for m in TOKEN.finditer(html):
            out.append(html[pos:m.start()])
            where = f'{self.page.name}:{html.count(chr(10), 0, m.start()) + 1}'
            if m.group(0).startswith('<!--'):
                out.append(m.group(0))
            elif m.group(1) is not None:
                out.append(self.script(m.group(1), m.group(2), where))
            elif m.group(3) is not None:
                out.append(m.group(3) + self.css(m.group(4), self.root, where) + '</style>')
            else:
                out.append(self.tag(m.group(0), where))
            pos = m.end()
        out.append(html[pos:])
        return ''.join(out)


def leftovers(html):
    """A last check: references outside scripts that still point outside the file."""
    rest = re.sub(r'<script\b[^>]*>.*?</script\s*>|<!--.*?-->', '', html, flags=re.S | re.I)
    found = [f'<{m.group(1)}> {m.group(2)}' for m in re.finditer(
        r'''<(?!a\b)([a-zA-Z][\w:-]*)\b[^>]*?\s(?:src|href|xlink:href|poster|data|srcset)\s*=\s*["']?'''
        r'''(?!data:|#|javascript:|mailto:|tel:)([^"'\s>]+)''', rest, re.I)]
    found += [f'url({m.group(1)})' for m in re.finditer(r'''url\(\s*['"]?(?!data:|#)([^'")]+)''', rest, re.I)]
    return found


def main():
    ap = argparse.ArgumentParser(description='Export an animated page to one self-contained HTML file.')
    ap.add_argument('piece', help='the piece folder, or its index.html')
    ap.add_argument('-o', '--output', help='the file to write (default: <folder name>.html inside the folder)')
    args = ap.parse_args()

    src = Path(args.piece).expanduser()
    page = src / 'index.html' if src.is_dir() else src
    if not page.is_file():
        sys.exit(f'export: no page at {page}')
    folder = page.resolve().parent
    out = Path(args.output).expanduser() if args.output else folder / (folder.name + '.html')
    if out.resolve() == page.resolve():
        sys.exit(f'export: the output would overwrite the page itself ({page}); choose another with -o.')

    ex = Exporter(page)
    html = ex.run()
    problems = ex.errors or leftovers(html)
    if problems:
        sys.exit('export: stopped, nothing written. Fix these and run it again:\n'
                 + '\n'.join('  - ' + p for p in problems))
    out.write_text(html, encoding='utf-8')
    print(f'export: wrote {out} ({out.stat().st_size / 1024:.0f} KB)')
    for name, size in sorted(ex.inlined.items()):
        print(f'  inlined {name} ({size / 1024:.1f} KB)')


if __name__ == '__main__':
    main()
