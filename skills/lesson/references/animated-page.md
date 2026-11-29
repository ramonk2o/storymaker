# Animated page

Used from step 8 to step 11 when the lesson is built as an animated page: an HTML page that runs the lesson step by step, with motion, captions and controls. The template is `../assets/animated-page/`; the export script is `../scripts/export.py`.

## The files

Copy the template's folder into the lesson's working folder, then fill it. It opens by double click, with no server.

- `index.html`: the page. Set `<title>` and `<html lang>` (the lesson's language), and write the scene, the markup the lesson animates, inside `<main id="stage">`.
- `lesson.js`: the blocks, their steps and their captions.
- `lesson.css`: the look and the scene's styles.
- `player.js`, `player.css`: the controls and the engine. Leave them as they are, so every lesson behaves the same.

The template's scene, steps and captions are a placeholder showing the shape; replace all of them.

## Steps and blocks

`lesson.js` calls `lesson({...})` once. Its `blocks` are the lesson's blocks from Gate 1, each with its `name` (shown on the timeline) and its `steps`; one step is one moment the presenter advances to. Number keys reach the first nine blocks. A step has:
- `label`: its short name, shown when hovering the timeline;
- `caption`: what is said during it;
- `run(p)`: what it shows, using the calls below.

Before every step the player calls `reset()`, which returns the scene to its neutral state, and the step then draws its whole state from there, because the audience reaches a step forward, backward, from the timeline or by `#N`. Write the state as CSS classes the step turns on: an element that stays on screen keeps its class and its transition carries it to the new state, so the master image continues instead of restarting.

`ui` in `lesson.js` translates the controls into the lesson's language. `pace` sets the default pace (1.2 runs everything 20% faster).

## Captions

The caption is what the presenter says, shown below the animation; it is the lesson's single source of what is said. HTML is allowed (`<em>` takes the accent color, `<b>` bold). Keep a caption within two lines at 16:9, about 140 characters; for longer speech, split the step or change the caption during it with `p.later(() => p.caption('…'), ms)`. The band keeps room for `--caption-lines` lines; raise it in `lesson.css` rather than letting captions grow.

Continuous play waits for the caption to be read: 1.4 s plus 55 ms per character from when the last caption appeared, at 1×.

## Animations and continuous play

Continuous play advances when the step's animations are done, its caption is read and at least 3.2 s have passed. The step tells the player when its animations are done:
- `p.later(fn, ms)`: runs `fn` `ms` into the step. Counted automatically.
- `p.hold(ms)`: an animation that runs on its own, such as a CSS transition, lasts `ms`.
- `const done = p.busy()`, then `done()` when it ends: an animation of unknown length, such as a 3D tween or a video.

The speed control (0.75× to 2×) applies to everything: `later` and `hold` divide by it; write every CSS duration and delay as `calc(<seconds>*var(--tf))`; a script-driven animation (`requestAnimationFrame`, a 3D clock) multiplies its elapsed time by `player.rate`.

## Title and summary screens

`p.title(kicker, title, subtitle)` shows a title screen (the opening, the closing); `p.summary(kicker, heading, [items])` shows numbered items one by one, as the closing of a block. The scene fades out while either is on.

## Screen rules

- **Nothing written over the animation.** What is said goes in the captions. Text inside the scene is part of the image (a word the animation is about, a label the author asked for), never a sentence laid over it.
- **Nothing hidden behind the captions or the controls.** The stage, the captions and the controls are three rows that never overlap; keep every layer of the scene inside `#stage` (no `position: fixed`). Check it rendered at 16:9 and on a narrow screen (`build.md`, Reviewing the rendered part).
- **Offline.** Every font, library, image and sound is a local file in the folder; no link points to the internet.

## The look

The tokens at the top of `lesson.css` (palette, `--font`, `--font-title`) set the look. They come from the author's visual style guide; without one, propose them in the first part (`build.md`, Style). A font is a local file in `fonts/`, declared with `@font-face`; a font from a web service is downloaded into `fonts/`, when its license allows, not linked.

## Assets

Images, fonts, sounds and libraries live in the lesson's folder (`img/`, `fonts/`, `media/`, `lib/`) and are named by relative paths. In a script, write a path as one whole string (`'img/a.png'`), not assembled from pieces, so the export finds it.

## A 3D library

The template has none. When a piece calls for 3D, add the library as a local copy in `lib/`, loaded with a plain `<script src="lib/…">` before `lesson.js` (no `defer`, no `async`). Use a build that sets a global (`THREE` for Three.js); check in the library's current documentation which file that is. A module that uses `import` doesn't load from a page opened by double click, and the export can't follow its imports. Draw on a `<canvas class="scene">` inside `#stage`, size it to `player.stage` when the stage resizes, and let each step set the targets the render loop moves toward, as with CSS classes. Text drawn on a canvas waits for `document.fonts.ready`.

## Export

At close, once the author is satisfied, run:

```
python3 <this skill's folder>/scripts/export.py <lesson folder>
```

It writes `<folder name>.html` inside the lesson folder (`-o` chooses another path): one file with every script, stylesheet, font and image inlined, which runs offline. It stops, writing nothing, on a remote URL or a missing file; fix them and run it again. It can't see a path a script assembles at runtime, a remote URL inside a script, a module import or a frame. Before delivering it, open the exported file, step through it and check that it requests nothing outside itself (the browser's network log, or the network off); when you can't, ask the author to. The folder stays the source: after any change, export again.
