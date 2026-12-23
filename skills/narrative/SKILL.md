---
name: narrative
description: "Plans the story that moves a specific person to decide, understand or act: what they fear and believe, a proposal when there's none, the arc, then the story in prose. Not for published texts (essay) or slides (deck). Runs only when called by name, by the user or another skill."
---

# Narrative

Plans the story that takes a specific person, whoever decides (a client, a board, a manager), from what they believe today to a change: deciding, understanding or acting. It gathers what this listener wants and fears, shapes the proposal when there's none, writes the arc with each fear answered at its point, then the story in prose. The final form is still open: the arc can later become a deck, a talk, a video or a memo. A request that already settles the form goes elsewhere, even when it must persuade one person: a text to publish or send, to the essay skill; slides, to the deck skill, which can take this skill's arc as material; a lesson, to the lesson skill. The test: a specific person must decide, understand or do something, and what will move them isn't settled yet.

Talk to the user in their language, and write every proposal in it. The story is written in the language the user asks for, or in the conversation's.

## Starting

The skill runs only when called by name, by the user or by another skill. A request that names only a subject, not the skill: offer the skill first in one short message (what it does differently, what it costs, your recommendation); if the user declines, handle the request without it and don't offer it again in this conversation. A request out of scope, from the start or midway: say so in one line, naming the essay skill for a text to publish or send, the deck skill for slides or the lesson skill for a lesson, and offer to go on without this skill; if the user wants the skill anyway, go on with it. Otherwise, go to step 1.

## Rules for every step

**Rounds.** Each message brings up to five numbered questions, each with your recommended answer and a one-line reason, so the user only confirms or corrects ("ok to all, except 3"):

```
1. [Question]
   → I recommend: [answer] — [reason]
```

Order them by risk: what would change the story most if wrong goes first, and a question whose answer changes others goes alone, its dependents in the next round. For a choice between options, number the options and mark the recommended one. When the material answers a question, use that answer and say where it came from; when the material contradicts itself, ask before building on either side. Missing material never blocks: draft, state the hypothesis and say where the information might be.

**Nothing invented.** Every figure, fact and quote comes from the material or the user; derived figures (sums, changes) are fine once checked. A fact only the user knows (a date, a result, what the listener said) is never guessed in a recommended answer: the recommendation asks for it, and it stays `[TO CONFIRM]` until the user gives it. A likely fear or belief of the listener may be proposed, marked as a hypothesis. What is still open at the arc's gate stays marked in the prose, and the gate request says so.

**Gates.** A gate asks for explicit approval of real text. "OK" or "go ahead" approve; silence, a passing comment or "ok to all" on a round's answers don't. What a gate approved is closed: a later step that needs to change it proposes the change, marked, and waits for approval. If its foundation changes (a fact doesn't hold, the listener changed, the proposal fell), say so and reopen that step instead of building on it.

**Frameworks.** `references/frameworks.md` holds storytelling frameworks by step, each with when it applies. Read its section at the start of steps 2 to 5.

## 1. The material

Read everything the user brought. One message with:
- your reading in a few lines: the change the story must bring about, in whom, and what the material already settles;
- a round on what is still open among these, and on every doubt or contradiction in the material:
  - the change: what the listener must decide, understand or do;
  - the listener: who decides, what they want, what they fear (the objections to expect), and what they believe today about the subject;
  - what can't change;
  - what the story can use: arguments, examples, proofs. Always ask for more, listing what the material already offers;
  - the proposal, when it already exists;
  - how the story will probably reach the listener, if known.

When they don't fit in one round, the riskiest go first and the rest follow in the next round, still before step 2. Without material, invite the user to dump loose ideas as they are, and work from those.

## 2. Central idea

The one idea the story must leave with the listener, in one sentence they could repeat: our point of view, with what is at stake for them. When the user has a clear view, phrase it more sharply; when not, propose two or three candidates drawn from the material. Adjust until the user recognizes it as theirs.

## 3. Proposal — Gate 1

When the change needs no proposal (the listener must only understand something), go to step 4. When a proposal exists, check it against what can't change and the listener's fears, tell the user where it breaks and how you'd repair it, and go to step 4 once that is settled.

When there's none, or the existing one can't be repaired and the user agrees to drop it, write in one message:
- the tension the proposal must answer: the gap between today and what the listener wants;
- the criteria, drawn from the tension: of coherence (it answers the tension and keeps what can't change) and of appeal (why the listener would want it);
- three paths that differ in what they propose, not in wording, each with a prototype (a name, a sample line, the form it takes), where its appeal comes from, and how it meets the criteria. Recommend one, saying why not the other two.

Ask the user to choose a path, as it is or adjusted: Gate 1. If the chosen path moves the central idea, propose the new sentence with the arc.

## 4. Arc — Gate 2

Write the arc in one message:

```
From: [what the listener believes today]
To: [the change]
Frameworks: [the ones the arc follows]

1. [The point's message, in one sentence, as the listener would hear it]
   Content: [the concrete material that carries it, with its source]
   Function: [what it does to the listener that the next point needs]
   Passage: [what pulls to the next point]

| Fear | Answered at |
```

- It opens on common ground: something the listener already holds as true or good.
- It shows the tension with concrete material (an example, a quote, a sum) instead of describing it.
- It answers every fear at a named point.
- It ends with what the listener must do or take away, and a next step.

Then the stress test, in the same message: open with the pre-mortem, "The story was told and [the listener] said no. Why?" Give the two or three most likely reasons, each grounded in the material (a fragile figure, a claim without evidence, a jump in the reasoning), with how the arc answers it. Then check the arc against the four rules above, that no point could go with nothing lost, and that every fact traces to the material or the user. Each failure changes the arc, or is left on purpose and the user is told.

Ask what to adjust, saying that the approval comes after the cold reader. Once the user has adjusted the arc, or has nothing to change, read `references/cold-reader.md` and run the cold reader on the arc they reviewed. Then, in one message: its answers next to what the story intends, and the arc with its fixes marked in it. Ask for approval of the arc: Gate 2.

## 5. Prose

Write the story as it would be told to the listener, in a tone fit for them: every point of the arc, in its order, with nothing the arc and the material don't hold. Before handing it over, reread it against the arc: no point dropped, added or moved, every fear answered where the table says, nothing invented.

Hand over the arc and the prose, in the conversation, or as files when the session can make them and the user needs them. The user then judges the story; their fixes go into the prose, and one that changes a point or a fear's answer changes the arc too, so the two always match. The story is done when the user is satisfied with it. Then offer to take the arc to its final form, calling the deck or the essay skill by name when the session has it.
