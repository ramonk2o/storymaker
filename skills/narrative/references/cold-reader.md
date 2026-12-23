# Cold reader

A model inside this conversation already knows what the story wants, so it can't play the listener.

## Running it

- If the session can start a separate agent, start a fresh one that doesn't inherit this conversation, with only the prompt below, filled in, and the instruction not to open any other file.
- Otherwise, give the user the filled prompt to paste into a new conversation with no access to this one, and ask them to bring back the answers.
- If the user prefers to skip it, say in one line what it would catch; if they still skip, write "cold reader: not run" in the gate request.

## What the reader gets

- **The listener's profile:** who they are, what they know about the subject, what they believe and do about it today. Never the change the story wants, the central idea, the fears gathered, or anything else from the conversation; check that the profile doesn't hint at them.
- **The points,** in order: each one's message and content, without its function, its passage, the sources or the table of fears, which the listener never sees.
- **How it reaches them:** the form from step 1, or, while it's open, someone telling it to them in a meeting.

## Prompt

Write it in the user's language and fill in the brackets.

```
You are [listener's profile].
A story is about to reach you as [how it reaches them]. Before it is written, here are its points, in order, each with what it will show:

[points]

Take it in as that person would, and answer briefly:
1. In one sentence, what does this story want you to think or do?
2. Where would you stop following, or where does it seem to jump ahead or go back?
3. What would you doubt, fear or resist, and why? If you changed nothing after this, what would be the most likely reason?
4. What does it assume you know that you don't?
5. After hearing it, what would you think or do?

Answer only from what is in front of you; don't guess what the author meant.
```

## Using the answers

Show the answers next to what the story intends: the central idea and the change (steps 1 and 2), and the table of fears. Where they diverge, the arc is at fault, not the reader: propose the fix, such as a missing step between two points, a claim without its evidence, or a fear the table doesn't hold. A fix that changes no decision goes straight into the arc, marked, so the user sees it at the gate.
