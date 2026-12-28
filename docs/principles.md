# storymaker principles

Storymaker's skills help with work that tells a story: a presentation that carries a message, a lesson that builds understanding one concept at a time, an essay that takes its reader through a thesis, a story, a question or a contemplation, a narrative that moves a specific person to a decision. Each skill plans the story with the user before making the piece, and checks it with a reader who never saw the conversation. A piece with no story to tell, such as slides that only support a meeting, is left out. This file holds the principles every skill follows, the principles specific to each skill, and the questions for judging a change. A change that breaks a principle is a design decision and needs the maintainer's explicit agreement.

## Taking a request

1. **One skill per request.** Each skill states at the start of its `SKILL.md` the requests it leaves out and which sibling covers them, so two skills never offer themselves for the same request; a request no skill fits is handled without the plugin.
2. **Offer before taking over.** A skill started by the subject of a request, not by its name, first offers itself in one short message: what it does differently, what it costs, and a recommended answer. If the user declines, the request is handled without the skill, which isn't offered again in that conversation.

## Planning with the user

3. **Propose before asking.** Each message brings a round of up to five numbered questions, each with the recommended answer and a one-line reason, ordered by risk; a question whose answer changes the others goes first, and its dependents wait. When the material answers a question, the skill uses that answer and says where it came from; when the material contradicts itself, the skill asks before building on either side. Missing material never blocks: the skill drafts, hypothesizes and says where the information might be.
4. **Nothing invented.** Every figure, fact and quote comes from the material or the user; derived figures (sums, changes) are fine once checked. A fact only the user can know is never guessed in a recommended answer; it stays `[TO CONFIRM]`. Facts about a tool (features, limits, syntax) come from its current official documentation, never from the model's memory.
5. **What to say, then how to show it, then making it.** A piece is rarely weak because of its surface; it is weak because it doesn't know what it wants to say. So the skills settle the content and its structure before the form, and both before making the piece, because effort spent on form anchors the conversation to a first version and is thrown away when the content moves. The only thing made early is a small sample (a passage, a few slides) that lets the user judge the plan on real material.
6. **Explicit approval at gates; what was approved is closed.** How many gates a skill has, and where, is part of that skill's design: each gate sits where a wrong decision would cost the work that comes after it, and the skill's own section below says why its gates are where they are. At a gate, the user judges real text or a sample, not a description of it. "OK" or "go ahead" approve; silence, a passing comment or approving a round's answers do not. Once approved, a decision is closed: a later stage that needs to change it proposes the change, marked, and waits for approval. If its foundation changes (a figure doesn't exist, the audience changed, the central idea fell), the skill says so and reopens that stage instead of building on it.

## Making and checking

7. **The build uses what the session has and is reviewed as rendered.** A skill doesn't depend on one building tool. It looks for the options the session actually has, weighs them against the piece (a mandatory template, how it will be shared and edited, whether the result can be reviewed) and recommends one; the build treats the approved plan as its specification. Before delivering, it looks at the rendered result (overflowing text, legibility, contrast) and fixes what doesn't match the plan.
8. **Checked before the costly step, by a reader who wasn't in the conversation.** Before the step that costs most to redo, the skill checks its own plan before showing it (every fact traces to the material or the user, nothing settled earlier is missing), fixes what it finds and tells the user only what needs their decision. Then a cold reader sees only what the real audience would see — the piece, the audience's profile without hints of the objective, and how the piece reaches them — and says what they understood, what they would do, where they stopped following and why the piece might not work. When the session can start a separate agent, the skill runs it; when it can't, it gives the user a ready prompt for a new conversation, because a model inside this conversation already knows the answer. A fix that changes an approved decision is a proposal the user approves; only fixes that change no decision go straight. The piece is done when the user is satisfied with it: no check asks the user to prove what the audience remembered.

## Building a skill

9. **Each skill stands alone.** A skill can be installed on its own and reads nothing outside its folder, so it carries every shared rule it needs in full. A shared rule is changed in every skill that states it, in the same branch.
10. **A lean core.** `SKILL.md` loads in full on every activation, so it holds only the flow and the rules every stage needs, in under about 4,000 tokens; what a single step or a single kind of piece uses lives in `references/`. The description, under about 300 characters, says when to use the skill and when not to.
11. **Capabilities, not tool names.** A skill describes what the session can do ("if the session can start an agent") instead of naming tools or products, which change across Claude surfaces. What it knows about target platforms lives in `references/` and is checked against current documentation before use, because it goes stale.
12. **English inside, the user's language outside.** Skills, references and every file in the repo are written in English; the skills talk to the user in the user's language.

## Skill principles

Each skill adds a section here when it is created, with the principles that apply only to it, including why its gates are where they are.

### deck

- **Started only by its name.** The deck runs only when the user or another skill calls it by name, so that other skills can start it and whether a deck gets planned is a caller's choice, not a description's; its description says so. If it still starts from a subject alone, the offer of principle 2 applies.
- **Where its gates sit.** Before the build, only the story and the look are approved. Gate 1 closes every slide's title and a content line saying what the slide brings to support or explain it, because the titles in order are the story, and a wrong story costs every block built on it; the slides' text isn't there, because a whole deck's text is too much to judge at once. Gate 2 closes the visual concept and the build tool, because every block is built in them; the concepts are all drawn on the same slides, the densest among them, so the user judges looks on real material and compares nothing else.
- **Built in blocks.** After Gate 2, the deck is written and built two to five slides at a time, following the arc's parts, each block shown finished and approved before the next, because a few finished slides are judged on what the audience will see, and a correction made on the first block reaches the later ones instead of being repeated across the whole deck. Content still comes before form, block by block: the slides' text, then each one's form, then the build. A block that needs an approved title to change stops and proposes it. What the user corrects is kept as a learning, reread before each block; one that would change an approved title or block is proposed, not applied. Only the user can ask to go on to the end without stops.
- **The checks read the titles, then the whole deck.** The skill's own check covers the titles with their content lines, and the cold reader gets the titles alone, before any visual, because a flaw in the story found after the build costs every block, and a content line would hide a gap the titles leave. Each block is reviewed rendered before it is shown. After the last block, the cold reader reads the whole built deck before the user's final approval, because the blocks were judged one at a time and only the whole shows whether the deck still lands.
- **One visual approach.** Each kind of information gets the form that shows it (a sequence as a flow, a comparison side by side, a set as dots, nested groups as nested circles, an abstract idea as a metaphor), the same kind the same way in every block, because a slide that solves its visual alone turns the deck into a collage.

### essay

- **Started only by its name.** The essay runs only when the user or another skill calls it by name, so that other skills can start it and whether a text gets planned is a caller's choice, not a description's; its description says so. If it still starts from a subject alone, the offer of principle 2 applies.
- **Where its gate sits.** One gate, on the outline of every paragraph with a sample passage in the chosen voice, before writing, because the order and weight of what the text says are decided in the outline, whatever drives it, a text written on an outline that later moves is rewritten whole, and a voice is judged on real sentences, not on a description of it.
- **The checks read the outline.** The skill's own check and the cold reader both run on the paragraph outline, before writing, because a flaw in the outline found in the written text costs the draft. What the cold reader is asked follows what drives the essay: only a thesis has to convince, and a question or a contemplation may end open. After writing, the user judges.
- **Traits, never passages.** A voice taken from an author is a few observable traits of their writing (tone, sentence rhythm, how they develop a thought, how they use examples), imitated in new sentences, because the text must be the user's: no passage of theirs is reproduced or closely paraphrased, and no signature phrase is used.

### lesson

- **Started only by its name.** The lesson runs only when the user or another skill calls it by name, so that other skills can start it and whether a lesson gets planned is a caller's choice, not a description's; its description says so. If it still starts from a subject alone, the offer of principle 2 applies.
- **Proposals, not rounds, while planning.** After the opening round, each planning step shows its proposal, small, and asks what changes, one step at a time, instead of a round of numbered questions (principle 3), because an author shapes a lesson by reacting to a structure in quick loops, and answers a batch of questions in prose anyway.
- **Where its gates sit.** Gate 1 closes the compact timeline, every concept with its explanation, visual and check, before any visual or lesson file, because the lesson's logical line is decided there and a lesson built early becomes the anchor the author corrects instead of rethinking. It is shown once, as a timeline and not a script, because after deciding everything in small steps, rereading a script is rework. Gate 2 is the part with the highest risk, built and seen, because a lesson's style and master image are judged by watching them, and the other parts repeat what it validated.
- **The checks read the timeline.** The skill's own check runs on the timeline, every fact and figure the lesson states is checked at its original source, and the cold reader reads the timeline with its explanations, all before Gate 1, because a flaw found in the built lesson costs the build. After the build, a cold reader is offered for confusion or wrong information, and the author judges.
- **One master image.** The lesson first looks for one image that runs through it from start to end, each concept a moment in it, and uses isolated visuals only when the subject doesn't allow one, because the audience keeps one image, and a visual per concept turns the lesson into a collage of examples.

### narrative

- **Started only by its name.** The narrative runs only when the user or another skill calls it by name, so that other skills can start it and whether a story gets planned is a caller's choice, not a description's; its description says so. If it still starts from a subject alone, the offer of principle 2 applies.
- **Where its gates sit.** Gate 1, only when the skill creates the proposal, is the choice among three paths, because the arc and the prose are built on the proposal, and a path judged on its prototype costs nothing to change. Gate 2 closes the arc before the prose, because what moves the listener is decided by the order of the points and where each fear is answered, and prose written on an arc that later moves is rewritten.
- **The checks read the arc.** The skill's own check and the cold reader, in the listener's place, run on the arc before Gate 2, because a flaw found in the prose costs the prose. After the prose, the user judges.
- **Every fear answered.** Each fear or objection gathered is answered at a named point of the arc, because a listener who keeps one unanswered says no whatever the rest says.

## Judging a proposal

1. Which case does it come from, and is it real or hypothetical?
2. Does it change behavior, or only wording?
3. Does it conflict with a principle, here or in the skill's own section? If so, is the case strong enough to change the principle?
4. Does it apply to most uses of the skill, or to one kind of piece? One kind belongs in `references/`, not in `SKILL.md`.
5. Does it add size, turns, steps or gates? If so, what does it save?

A proposal for a new skill also answers:

6. Is its plan or its check different from every existing skill's? Another kind of piece with the same plan and check is a case in an existing skill.
7. Which requests does it take from a sibling, and is the sibling's scope changed in the same branch?

<!-- sensei:limits
skill_tokens: 4000
description_chars: 300
-->
