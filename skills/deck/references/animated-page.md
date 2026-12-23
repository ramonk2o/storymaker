# Animated page

Used in step 7 when the deck is built as an animated page: an HTML page that runs the deck step by step, each slide's approved text in an area of its own and the animation illustrating beside it, with the speaker notes as captions below it and controls under them. The template is `../assets/animated-page/`; the export script is `../scripts/export.py`.

## The files

Copy the template's folder into the deck's working folder before the first block, then fill it block by block: each block adds its slides, steps and scene to the same folder, so the page always holds every block built so far. It opens by double click, with no server.

- `index.html`: the page. Set `<title>` and `<html lang>` (the deck's language), and write the scene, the markup the deck animates, in place of the template's `<svg class="art">`, inside the slide in `<main id="stage">`.
- `lesson.js`: the parts, their slides and steps, and the captions.
- `lesson.css`: the look, the slide layout and the scene's styles.
- `player.js`, `player.css`: the controls and the engine, shared with the lesson skill. Leave them as they are, so every piece behaves the same.

The template's slide text, scene, steps and captions are a placeholder showing the shape; replace all of them.

## The slide text

Every slide of the plan is on the page, with its approved title as the heading and its body as the screen text, exactly as Gate 1 approved them with the Gate 2 changes. Write them in `slides` in `lesson.js`; a body may hold `<p>`, `<ul>` and `<em>` (the accent color). The text stays on screen for all the slide's steps, in its own area: beside the animation on a wide screen, above it on a tall one. `slide(text, ...steps)` wraps a slide's steps: each shows the text before running, and a slide that wasn't on screen fades in and makes continuous play wait to read it.

## Steps and blocks

`lesson.js` calls `lesson({...})` once. Its `blocks` are the arc's parts (the player's blocks, not the blocks the deck is built in), each with its `name` (shown on the timeline) and its `steps`; one step is one moment the presenter advances to, and a slide has one step or more. Number keys reach the first nine blocks. A step has:
- `label`: its short name, shown when hovering the timeline;
- `caption`: what is said during it;
- `run(p)`: what it shows, using the calls below.

`reset()` is a function you write in the `lesson({...})` object: it returns the scene to its neutral state by clearing every class the steps turn on. The player calls it before every step, and the step then draws its whole state from there, because the audience reaches a step forward, backward, from the timeline or by `#N`. Write the state as CSS classes the step turns on: an element that stays on screen keeps its class and its transition carries it to the new state, so the illustration continues instead of restarting. A class that `reset()` misses stacks from step to step, and going back, jumping or opening `#N` shows a wrong scene.

`ui` in `lesson.js` translates the controls into the deck's language. `pace` sets the default pace (1.2 runs everything 20% faster).

## Captions

The caption is what the presenter says, shown below the animation: the deck's speaker notes. The plan has none, so write them in the build: what the presenter says during each step, drawn from the approved slide text and the material, with no fact, figure or claim the plan doesn't have. HTML is allowed (`<em>` takes the accent color, `<b>` bold). Keep a caption within two lines at 16:9, about 140 characters; for longer speech, split the step or change the caption during it with `p.later(() => p.caption('…'), ms)`. The band keeps room for `--caption-lines` lines; raise it in `lesson.css` rather than letting captions grow.

The viewer can switch captions off, as in a live talk where the presenter speaks, so the slide must make sense without them. Continuous play still waits the caption's reading time when they are off, the time the presenter takes to say it: 1.4 s plus 55 ms per character from when the last caption appeared, at 1×. The browser remembers whether captions are on and the speed.

## Animations and continuous play

Continuous play advances when the step's animations are done, its caption is read and at least 3.2 s have passed. The step tells the player when its animations are done:
- `p.later(fn, ms)`: runs `fn` `ms` into the step. Counted automatically.
- `p.hold(ms)`: an animation that runs on its own, such as a CSS transition, lasts `ms`.
- `const done = p.busy()`, then `done()` when it ends: an animation of unknown length, such as a 3D tween or a video.

The speed control (0.75× to 2×) applies to everything: `later` and `hold` divide by it; write every CSS duration and delay as `calc(<seconds>*var(--tf))`; a script-driven animation (`requestAnimationFrame`, a 3D clock) multiplies its elapsed time by `player.rate`.

## Title and summary screens

`p.title(kicker, title, subtitle)` shows a title screen; `p.summary(kicker, heading, [items])` shows numbered items one by one. The slide's text area and the scene fade out while either is on, so use them only for a slide whose approved text they show whole and that has no animation: a cover or a closing as a title screen, a slide whose body is a list as a summary. A cover or closing whose approved text doesn't fit those slots is a normal slide. A step that shows one sets `shown = null`, so the next slide's text fades back in.

## Screen rules

- **Nothing written over the animation.** The slide's text goes in its area, what is said in the captions. Text inside the scene is a label that is part of the image (the name of a part, a figure the animation shows); sentences go in the text area or the captions.
- **Nothing hidden behind the captions or the controls.** The stage, the captions and the controls are three rows that never overlap, and inside the stage the text area and the scene never overlap; keep every layer of the scene inside its area of `#stage` (no `position: fixed`). Check it rendered at 16:9 and on a narrow screen (`build.md`, Reviewing the rendered block). An approved body that doesn't fit its area at a legible size isn't shrunk further or cut: propose a shorter text to the user, since the text was closed at Gate 1.
- **Offline.** Every font, library, image and sound is a local file in the folder; no link points to the internet.

## The look

The tokens at the top of `lesson.css` (palette, `--font`, `--font-title`) set the look. They come from the approved visual concept. A font is a local file in `fonts/`, declared with `@font-face`; a font from a web service is downloaded into `fonts/`, when its license allows and the user approves the download, not linked.

## Assets

Images, fonts, sounds and libraries live in the deck's folder (`img/`, `fonts/`, `media/`, `lib/`) and are named by relative paths. In a script, write a path as one whole string (`'img/a.png'`), not assembled from pieces, so the export finds it.

## A 3D library

The template has none. When a piece calls for 3D, add the library as a local copy in `lib/`, loaded with a plain `<script src="lib/…">` before `lesson.js` (no `defer`, no `async`). Downloading the library is a step the user approves. Use a build that sets a global; check in the library's current documentation or repository which file that is. A module that uses `import` doesn't load from a page opened by double click, and the export rejects it. Three.js shipped its global build (`build/three.min.js`, which sets `THREE`) up to r160, the npm package `three@0.160.0`; r161 removed it and later releases ship only modules. So either use r160, or, when the piece needs a later release, bundle the modules it uses into one file that sets a global (an IIFE bundle) and keep that file in `lib/`. Draw on a `<canvas class="art">` in place of the template's `<svg>`, size it to its area when the stage resizes, and let each step set the targets the render loop moves toward, as with CSS classes. Text drawn on a canvas waits for `document.fonts.ready`.

## Export

Only after the final approval of the deck (step 7), run:

```
python3 <this skill's folder>/scripts/export.py <deck folder>
```

It writes `<folder name>.html` inside the deck folder (`-o` chooses another path): one file with every script, stylesheet, font and image inlined, which runs offline. It stops, writing nothing, on a remote URL or a missing file; fix them and run it again. It can't see a path a script assembles at runtime, a remote URL inside a script, a module import or a frame. Before delivering it, open the exported file, step through it and check that it requests nothing outside itself (the browser's network log, or the network off); when you can't, ask the user to. The folder stays the source: after any change, export again.
