# Build

Used in step 7, before the first block and for each block.

## Choosing how to build

- Look at what this session can actually do to make slides: a page with animated or step-by-step scenes, slide-deck artifact types, skills that build presentation files, connectors to apps that make presentations, code that writes a file, and whether you can see the rendered result. Offer only what exists. Facts about a tool (features, limits, syntax) come from its current documentation, not from memory.
- Judge each option against this deck: the guide or a mandatory template, how the deck will be shared (a link, a file, a PDF), who edits it afterwards and where, and whether you can review it rendered.
- **The animated page.** When the session can write files and see an HTML page rendered, offer the skill's own format: a page that runs the deck step by step, each slide's approved text on screen in an area of its own and the animation illustrating beside it, the speaker notes as captions below it that can be switched off for a live talk, step and part controls, continuous play and speed, exported at close as one file that runs offline (`animated-page.md`, template in `../assets/animated-page/`, script in `../scripts/export.py`). It doesn't fit a deck that must be edited afterwards in a presentation app or follow a template made for one.
- Offer up to four options, numbered, each with one pro and one con for this deck, and recommend one with the reason. One option always exists: the approved plan as a specification the user builds from by hand or pastes into another tool, with a warning that external tools often alter the data.
- If the chosen option needs a file the user hasn't given (a template), ask for it before building.

## Building a block

The two gates are the specification: the approved slide text with the Gate 2 changes, the concept and the illustration plan, plus the learnings log. No rewritten titles, added slides, swapped forms or text the plan doesn't have, such as speaker notes, except an animated page's captions. For an animated page, read `animated-page.md` before the first block.

Each block is added to the same deck, which grows block by block; a block that comes after an approved one leaves it as it is. When the chosen option can't build slides (a specification the user builds from by hand or pastes into another tool), a block is its slides' text and a sketch of each, drawn as the Gate 2 sample was.

## Reviewing the rendered block

Look at images or a preview of the block's slides, not only the code or text behind them, and fix before showing it:
- **Against the plan:** every slide of the block present, the exact text, correct data, the planned form and highlight.
- **Form:** text cut off, overflowing or overlapping (on an animated page, the slide text over the scene or anything behind the captions or controls, at 16:9 and on a narrow screen); type too small for the format; weak contrast; a color meaning two things.
- **The concept** holds across this block and the approved ones: the same kind of information in the same form, the same color for the same meaning.

Fix what is only form; anything that changes content is a proposal. Tell the user what you fixed. If you can't see the rendered result (a specification for another tool, a file the session can't render), hand this review over as a checklist for the user.

## The user's corrections

Apply the user's corrections in the built block, slide by slide, instead of rebuilding it, so what was already right stays as it is. The same goes for the fixes accepted after the final cold reader.
