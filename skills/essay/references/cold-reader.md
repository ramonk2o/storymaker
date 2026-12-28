# Cold reader

A model inside this conversation already knows what the text wants to say, so it can't play the reader.

## Running it

- If the session can start a separate agent, start a fresh one that doesn't inherit this conversation, with only the prompt below, filled in, and the instruction not to open any other file.
- Otherwise, give the user the filled prompt to paste into a new conversation with no access to this one, and ask them to bring back the answers.
- If the user prefers to skip it, say in one line what it would catch; if they still skip, write "cold reader: not run" in the gate request.

## What the reader gets

- **The reader profile:** who they are, what they know about the subject, what they believe and do about it today. Never the objective, the driver, the center, what the text should leave with the reader, or anything else from the conversation; check that the profile doesn't hint at them.
- **The outline,** in order: the title and the paragraph lines, without the part headings and the echo notes, which the reader never sees.
- **How it reaches them:** a blog post they clicked, a newsletter in their inbox, a column in a publication, a document someone sent them.

## Prompt

Write it in the user's language and fill in the brackets, with the questions of the text's driver.

```
You are [reader profile].
A text is about to reach you as [how it reaches them]. Before it is written, here is its title and one line for each paragraph, in order, saying what that paragraph will say:

[outline]

Read it as that person would, and answer briefly:
[questions]

Answer only from what is in front of you; don't guess what the author meant.
```

Questions for a thesis:

```
1. In one sentence, what does this text want you to think or do?
2. Where would you stop reading, or where does it seem to jump ahead or go back?
3. What would you doubt or resist, and why? If you changed nothing after this, what would be the most likely reason?
4. What does it assume you know that you don't?
5. After reading it, what would you think or do?
```

Questions for a story, a question or a contemplation:

```
1. What stayed with you?
2. Where did your attention drop?
3. Where does it explain too much, or force a conclusion?
```

## Using the answers

Show the answers next to what the text intends: the center, and what the text should leave with the reader (steps 1 and 2). Where they diverge, the outline is at fault, not the reader: propose the fix. A fix that changes no decision goes straight into the outline, marked, so the user sees it at the gate.

- **Thesis:** a line that states its point, a missing step between two parts, an argument without its evidence, a doubt the text doesn't answer.
- **Story, question, contemplation:** a line made more concrete, moved or cut where attention dropped; an explanation or a conclusion taken out where the text forced it. The reader doesn't have to name the center: the outline is at fault when what stayed has nothing to do with it. In a question or a contemplation, a reader left wondering is what an open ending does, not a divergence.
