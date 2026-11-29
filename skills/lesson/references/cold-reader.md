# Cold reader

Used in step 7, on the timeline with its explanations, before Gate 1, and offered in step 11, on the built lesson. A model inside this conversation already knows what the lesson wants to teach, so it can't play the audience.

## Running it

- If the session can start a separate agent, start a fresh one that doesn't inherit this conversation, with only the prompt below, filled in, and the instruction not to open any other file.
- Otherwise, give the user the filled prompt to paste into a new conversation with no access to this one, and ask them to bring back the answers.
- If the user prefers to skip it, say in one line what it would catch; if they still skip, write "cold reader: not run" in the Gate 1 request.

## What the reader gets

- **The audience profile:** who they are, what they know about the subject today. Never the molecule, what they should understand after, or anything else from the conversation; check that the profile doesn't hint at them.
- **The lesson,** in order, as the audience will receive it: for each concept, what is said (the explanation, the memorable sentence), what is shown (the visual, in words) and the check, without the block headings or the fixes/prepares labels.
- **How it reaches them:** presented live by a teacher, or recorded and watched alone.

## Prompt

Write it in the user's language and fill in the brackets.

```
You are [audience profile].
[Live: You are attending a lesson; a teacher is presenting it.] [Recorded: You are watching a recorded lesson on your own.] Here is what you will hear and see, in order, with the questions put to you along the way:

[lesson]

Follow it as that person would, and answer briefly:
1. In one sentence, what did this lesson teach you?
2. Explain it back as you would to a friend.
3. Where did you get lost, or where was a word or an idea used before it was explained?
4. Which image or comparison would you keep, and did any of them confuse you?
5. Which question along the way could you not answer at that point, and why?

Answer only from what is in front of you; don't guess what the author meant.
```

## Using the answers

Show the answers next to what the lesson intends: the molecule, and what the audience should understand after (steps 1 and 2). Where they diverge, the timeline is at fault, not the reader: propose the fix, such as a missing atom between two others, a word to explain earlier or replace, an image that misleads, or a check placed before what it needs. A fix that changes no decision goes straight into the timeline, marked, so the author sees it at Gate 1; one that changes what a concept means is the author's call.

## After the build

Offered in step 11, for confusion or wrong information in the built lesson. Run it as above, but give the reader the built lesson as the audience receives it (its text and captions in order, with each scene described when the reader can't see it) and only the audience profile, and ask:

```
You are [audience profile]. This lesson was made for you. Here it is, in order:

[built lesson]

1. Where did you get confused, and why?
2. What looks wrong or contradicts something else in the lesson?
3. What would you cut or change, and why?
```

Check each point in the built lesson before passing it on. Then group them under "I recommend doing" and "Your call", and say which ones you disagree with and why. The author decides what to apply; drop nothing on your own.
