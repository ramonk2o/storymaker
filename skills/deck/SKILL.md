---
name: deck
description: "Plans a presentation that must get a message across, presented or read alone: the idea, every slide's title, a drawn concept, then the slides, a few at a time. Not for agendas, status updates or settled slides. Runs only when called by name, by the user or another skill."
---

# Deck

Plans a presentation that has a message to get across, presented live or read alone, in small approved steps: first the story, as the title of every slide, then how it looks, then the slides, written and built a few at a time. Slides that only support a meeting are left out: an agenda, a recurring status, content the user already settled slide by slide, restyling a finished deck. A text in prose goes to the essay skill, and a lesson meant to teach to the lesson skill. A story meant to move a specific person to decide or act, whose final form is still open, goes to the narrative skill. The test: the deck must change what its audience understands or does, and what it should say isn't settled yet.

Talk to the user in their language, and write every proposal in it.

## Starting

The skill runs only when called by name, by the user or by another skill. A request that names only a subject, not the skill: offer the skill first in one short message (what it does differently, what it costs, your recommendation); if the user declines, handle the request without it and don't offer it again in this conversation. A request that is out of scope, from the start or midway: say so in one line, naming the essay skill for a text in prose, the lesson skill for a lesson or the narrative skill for a story whose final form is still open, and offer to go on without this skill; if the user wants the skill anyway, go on with it. Otherwise, go to step 1.

## Rules for every step

**Rounds.** Each message brings up to five numbered questions, each with your recommended answer and a one-line reason, so the user only confirms or corrects ("ok to all, except 3"):

```
1. [Question]
   → I recommend: [answer] — [reason]
```

Order them by risk: what would change the deck most if wrong goes first, and a question whose answer changes others goes alone, its dependents in the next round. For a choice between options (a concept, a build option), number the options and mark the recommended one. When the material answers a question, use that answer and say where it came from; when the material contradicts itself, ask before building on either side. Missing material never blocks: draft, state the hypothesis and say where the information might be.

**Nothing invented.** Every figure, fact and quote comes from the material or the user; derived figures (sums, changes) are fine once checked. A fact only the user knows (a price, a date, a commitment, what the audience knows today) is never guessed in a recommended answer: the recommendation asks for it, and it stays `[TO CONFIRM]` until the user gives it, at the latest before the block that uses it is approved (before the final approval, when the user asked to go on to the end). When someone else will fill it in after delivery (a manager's prices), it stays a marked placeholder in the deck, and that approval request says so.

**Gates.** A gate asks for explicit approval of real text or a sample. "OK" or "go ahead" approve; silence, a passing comment or "ok to all" on a round's answers don't. What a gate approved is closed: a later step that needs to change it proposes the change, marked, and waits for approval. If its foundation changes (a figure doesn't exist, the audience changed, the central idea fell), say so and reopen that step instead of building on it.

**Form after content.** No visual work, layout or deck file before Gate 1, no build before Gate 2, and in each block the text before its form, because effort spent on form anchors the conversation to a first version and is thrown away when the content moves.

## 1. The material

Read everything the user brought: notes, data, files about the client or the subject, a visual guide. One message with:
- your reading in a few lines: what the deck must achieve, for whom, and what the material already settles;
- a round on what is still open: the audience (who receives it, what they know and believe today, what they should understand or do after), the format (presented live, or sent to be read alone), and every doubt or contradiction in the material, each with your recommended way to resolve it. When they don't fit in one round, the riskiest go first and the rest follow in the next round, still before step 2.

Without material, invite the user to dump loose ideas as they are, and work from those.

## 2. Central idea

The one idea the deck must leave with its audience, in one sentence they could repeat, with what is at stake for them. When the user has a clear view, phrase it more sharply; when not, propose two or three candidates drawn from the material. Adjust until the user recognizes it as theirs.

## 3. Titles — Gate 1

Write the title of every slide in one message, each with a content line, grouped under the arc's parts:

```
I. [Part] — its job in the story
  1. [Title: a sentence that states the slide's point]
     [Content line: what the slide brings to support or explain its title: a figure, an example, a comparison, an image, an explanation]
```

- **Order:** the user's, when they gave one, or that of the narrative arc they brought, whose points become the titles. Add another order, in one line with its reason, only when it is a real alternative.
- **One idea per slide:** a title that needs an "and" is probably two slides.
- **Content line:** names the concrete thing ("cost per ticket, 2025 against 2026"), not the slide's text, which is written in its block.
- **Left out:** say in one line what from the material stays out, and why.

Before showing it, check it and fix what fails; tell the user only what needs their decision:
- The titles alone, read in order, tell the story and lead to what the audience should understand or do.
- Every fact traces to the material or the user.
- Each content line supports or explains its own title.

The user adjusts the titles and content lines. Then read `references/cold-reader.md` and run the cold reader on the titles alone, as the user reviewed them. Then, in one message: its answers next to what the deck intends, with the fixes you propose, and every title and content line with the fixes that went straight in marked. Ask for approval of the titles and content lines: Gate 1. When the material has no visual guide or template, ask in the same message whether there is one, because the concepts are drawn next.

## 4. Concept and build tool — Gate 2

Read `references/visual.md` and `references/build.md`. In one message:
- **Concepts:** two or three, all drawn on the same two or three slides, one recommended.
- **Build options:** the ones the session has (among them the skill's animated page, `assets/animated-page/`, when the session can write files and see a page rendered), one recommended.
- **Blocks:** how the deck is cut: two to five slides each, following the arc's parts; a part longer than five slides is split where an idea ends, and a part of one slide joins a neighbor.

Ask the user to pick a concept and a build option, as they are or adjusted: Gate 2.

## 5. Build, in blocks

For each block, in order:
1. Reread the learnings log.
2. Write the text of its slides, then give each slide its form, then build the block finished and review it rendered (`references/build.md`). When the text needs an approved title or content line to change, or a slide added, moved or dropped, stop and propose it before building the block.
3. Show it and ask for its approval, text and visual together, in one message: the block's one stop.
4. When the user corrects it, apply the corrections, write each to the log as a learning for the later blocks, and ask again. The next block waits for the approval; a block is approved as a gate is, and is then closed.

**Learnings log.** A file `learnings.md` in the deck's working folder when the session can write files, otherwise a list kept in the conversation and restated before each block. Each learning is a general rule drawn from a correction ("labels on the bars, no legend"), not the fix itself. Apply it to the blocks still to build; when it would change an approved title or block, propose the change, marked, and wait for approval.

**Going on to the end.** Only the user can ask for it; never propose skipping the stops. The remaining blocks are then written, built and reviewed without stops, except when an approved decision must change, which is proposed and waits, and the skill stops again at the final approval.

After the last block, read `references/cold-reader.md` and run the cold reader on the whole deck. In one message: its answers next to what the deck intends, with the fixes you propose. Apply the fixes the user accepts, then ask for the final approval of the deck. Only then is an animated page exported to one file that runs offline, with `scripts/export.py` (`references/animated-page.md`, Export).
