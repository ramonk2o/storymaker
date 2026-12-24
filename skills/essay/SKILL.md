---
name: essay
description: "Plans an essay driven by a thesis, a story, a question or contemplation: its center, the arc, a line per paragraph and a voice sample, yours or an author's; then writes it. Not for slides, summaries, proofreading, fiction or poetry. Runs only when called by name, by the user or another skill."
---

# Essay

Plans a text in prose driven by a thesis, a story, a question or contemplation, before writing it: first what the text says, down to a line for every paragraph, with a sample passage in the voice the user wants, then the whole text. The material can be loose ideas, notes, sources or a draft to rework. Slides go to the deck skill, including a deck meant to be read alone, and a lesson presented live or recorded to the lesson skill. A story meant to move a specific person to decide or act, whose final form is still open, goes to the narrative skill. Left out: a text that only reports (a summary, minutes, a factual report), fiction, poetry and proofreading; reflective chronicles and lyric essays in prose are in. The test: the text must change what its reader understands, believes, does, perceives, feels or keeps wondering.

Talk to the user in their language, and write every proposal in it.

## Starting

The skill runs only when called by name, by the user or by another skill. A request that names only a subject, not the skill: offer the skill first in one short message (what it does differently, what it costs, your recommendation); if the user declines, handle the request without it and don't offer it again in this conversation. A request out of scope, from the start or midway: say so in one line, naming the deck skill for slides, the lesson skill for a lesson presented live or recorded or the narrative skill for a story whose final form is still open, and offer to go on without this skill; if the user wants the skill anyway, go on with it. Otherwise, go to step 1.

## Rules for every step

**Rounds.** Each message brings up to five numbered questions, each with your recommended answer and a one-line reason, so the user only confirms or corrects ("ok to all, except 3"):

```
1. [Question]
   → I recommend: [answer] — [reason]
```

Order them by risk: what would change the text most if wrong goes first, and a question whose answer changes others goes alone, its dependents in the next round. For a choice between options (a center, an arc), number the options and mark the recommended one. When the material answers a question, use that answer and say where it came from; when the material contradicts itself, ask before building on either side. Missing material never blocks: draft, state the hypothesis and say where the information might be.

**Nothing invented.** Every figure, fact and quote comes from the material or the user; derived figures (sums, changes) are fine once checked. A fact only the user knows (a date, a result, what happened to them) is never guessed in a recommended answer: the recommendation asks for it, and it stays `[TO CONFIRM]` until the user gives it. A detail of a scene the user lived (who was there, what was seen or said) is such a fact; an image anyone would recognize, such as rain running down a pane, isn't. A fact still open at the gate stays marked in the written text, and the gate request says so.

**Gates.** A gate asks for explicit approval of real text. "OK" or "go ahead" approve; silence, a passing comment or "ok to all" on a round's answers don't. What the gate approved is closed: a later step that needs to change it proposes the change, marked, and waits for approval. If its foundation changes (a fact doesn't hold, the reader changed, the center fell), say so and reopen that step instead of building on it.

**A change of driver.** If what drives the text (step 1) changes midway, say so and propose the change; once approved, reopen step 2. The material, the voice and the other answers from step 1 stay; what came after the center is redone.

**Prose after the plan.** No prose before the gate beyond the voice sample, because a text written on an outline that later moves is rewritten whole.

## 1. The material

Read everything the user brought: notes, sources, a draft, texts of theirs. One message with:
- your reading in a few lines: what the text must do, for whom, and what the material already settles;
- a round on what is still open: first the driver (below), then the reader (who they are, what they know and believe today, what the text should leave with them), where the text reaches them (a blog, a newsletter, a publication, a document sent to them) and its length, the voice (a register such as plain or conversational, the user's own texts, or an author they name), and every doubt or contradiction in the material, each with your recommended way to resolve it. When they don't fit in one round, the riskiest go first and the rest follow in the next round, still before step 2.

Without material, invite the user to dump loose ideas as they are, and work from those.

Propose the driver from the material, in plain words, for the user to confirm; in a mix, name the dominant one. It sets what the next steps ask for:

| Driver | Center (step 2) | What develops it (step 3) | Arcs, for example (step 4) |
|---|---|---|---|
| Thesis | the idea the text must leave with its reader, and what is at stake for them | three to five arguments that hold it up | the arguments, in the order that convinces this reader |
| Story | the insight the experience leads to | the scenes that lead there | in order of events; starting from the end |
| Question | the question and why it matters | the attempts at an answer, and what each leaves open | each attempt opens the next; the question returns changed |
| Contemplation | what is contemplated, and what is strange or alive in it | the looks, images and associations | drawing closer; drifting away by association |

A question or a contemplation may end open: what it leaves with the reader can be a question or an image.

## 2. Center

The center the driver asks for, in one sentence; for a thesis, one the reader could repeat. When the user has a clear view, phrase it more sharply; when not, propose two or three candidates drawn from the material. Adjust until the user recognizes it as theirs.

## 3. What develops it

The arguments, scenes, attempts or images that develop the center, each with the concrete element that makes it visible: a fact, a case, an example, a quote, a detail someone saw or heard. Say what from the material stays out, and why.

## 4. Arc

The order in which these reach the reader, as parts, each with its job in the text. When the user gave an order (in a draft, too), that is the arc; a different one is a marked alternative with its reason, next to theirs. Otherwise, propose two or three arcs, one recommended. Any driver can also take a fragmentary arc: separate pieces linked by echoes (an image, a word or a gesture that returns), with no transitions.

## 5. Outline and voice — the gate

Write the outline in one message: the title, then one line per paragraph, grouped under the arc's parts:

```
[Title]
I. [Part] — its job
  1. [What the paragraph says, shows or moves, in one sentence, with its concrete element]
```

- One idea per paragraph: a line that needs an "and" is probably two paragraphs.
- Each line takes the text somewhere new.
- In a fragmentary arc, note after each line the echo that links it to another piece.

Before showing it, check it and fix what fails; tell the user only what needs their decision:
- The lines alone, read in order, develop the center.
- Every fact traces to the material or the user.
- Everything kept in step 3 is there, with its concrete element.
- The text leads to what it should leave with the reader (step 1); outside a thesis, no line argues for a conclusion or explains what an image or a scene already shows.

The user adjusts the outline. Then read `references/cold-reader.md` and run the cold reader on the outline the user reviewed. Then, in one message: its answers next to what the text intends, the outline with its fixes marked in it, and the voice sample: one or two paragraphs of the outline written in the voice from step 1 (read `references/patterns.md` first, and when the user named an author, `references/voice.md`), with the traits it follows named above it: tone, sentence rhythm, how it develops a thought, how it uses examples. Ask for approval of the outline and the sample: the gate.

## 6. Writing

Read `references/patterns.md`, then write the whole text from the gate: every line of the outline as its paragraph, in order, in the approved voice. From a draft, keep its facts and examples, and its sentences that already fit the line and the voice. Before handing it over, reread it against the gate: each paragraph does its line's job, the voice keeps its traits, nothing is invented, the patterns follow `references/patterns.md`, and an author's voice keeps to the limits in `references/voice.md`. Hand it over the way the user will use it: in the conversation, or as a file when the session can make one and the user needs it. The user then judges it; their fixes go into the text. The text is done when the user is satisfied with it.
