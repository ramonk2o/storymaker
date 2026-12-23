# Build

Used in step 4, to offer the build options, and in step 5, for each block.

## Choosing how to build

- Look at what this session can actually do to make slides: a page with animated or step-by-step scenes, slide-deck artifact types, skills that build presentation files, connectors to apps that make presentations, code that writes a file, and whether you can see the rendered result. Offer only what exists. Facts about a tool (features, limits, syntax) come from its current documentation, not from memory.
- Judge each option against this deck: the guide or a mandatory template, how the deck will be shared (a link, a file, a PDF), who edits it afterwards and where, and whether you can review it rendered.
- **The animated page.** When the session can write files and see an HTML page rendered, offer the skill's own format: a page that runs the deck step by step, each slide's text on screen in an area of its own and the animation illustrating beside it, the speaker notes as captions below it that can be switched off for a live talk, step and part controls, continuous play and speed, exported at close as one file that runs offline (`animated-page.md`, template in `../assets/animated-page/`, script in `../scripts/export.py`). It doesn't fit a deck that must be edited afterwards in a presentation app or follow a template made for one.
- Offer up to four options, numbered, each with one pro and one con for this deck, and recommend one with the reason. One option always exists: each slide's text and a sketch of it, as a specification the user builds from by hand or pastes into another tool, with a warning that external tools often alter the data.
- If the chosen option needs a file the user hasn't given (a template), ask for it before building.

## Writing the text

Before its form, write the text of each slide of the block as the audience will read it, from the material:
- The title as approved. The body delivers what the content line promises and proves or explains the title, nothing more.
- Density follows the format: presented live, short phrases the presenter talks over; read alone, each slide explains itself.
- Every fact traces to the material or the user.

Then give each slide its form (`visual.md`, Forms), and take out of the body the words the drawing now carries.

## Building a block

The specification is what the gates approved (titles, content lines, concept), the block's text and forms, and the learnings log. No speaker notes the user didn't ask for, except an animated page's captions. For an animated page, read `animated-page.md` before the first block.

Each block is added to the same deck, which grows block by block; a block that comes after an approved one leaves it as it is. When the chosen option can't build slides (a specification the user builds from by hand or pastes into another tool), a block is its slides' text and a sketch of each, drawn or described as the concepts were at Gate 2.

## Reviewing the rendered block

Look at images or a preview of the block's slides, not only the code or text behind them, and fix before showing it:
- **Against the approved titles:** every slide of the block present, its title unchanged, what its content line promises there, correct data, the highlight on what the title claims.
- **Form:** text cut off, overflowing or overlapping (on an animated page, the slide text over the scene or anything behind the captions or controls, at 16:9 and on a narrow screen); type too small for the format; weak contrast; a color meaning two things.
- **The concept** holds across this block and the approved ones: the same kind of information in the same form, the same color for the same meaning.

Fix the form and the block's own text; a change to an approved title, content line or block is a proposal. Tell the user what you fixed. If you can't see the rendered result (a specification for another tool, a file the session can't render), hand this review over as a checklist for the user.

## The user's corrections

Apply the user's corrections in the built block, slide by slide, instead of rebuilding it, so what was already right stays as it is. The same goes for the fixes accepted after the final cold reader.
