# Storymaker

Skills for work that tells a story: narratives, decks, lessons and essays. Each one plans the story with you first, then checks it with a reader who never saw the conversation, before making the piece.

Most AI-made slides, lessons and texts start from a blank page and a vague prompt. Storymaker starts from the point: what the piece must say, to whom, and in what order. Only then does it design or write.

## What you get

| Skill | You bring | You get |
|---|---|---|
| **narrative** | Someone who must decide, understand or act, and what you know about them, with or without a proposal | A proposal to choose from three paths when you have none, the arc with each of their fears answered, then the story in prose, ready to become a deck, a talk, a video or a memo |
| **deck** | A message to get across, plus any notes, data or a draft | The central idea, the title of every slide with what it brings, two or three drawn concepts to pick from, then the deck written and built a few slides at a time, each block approved before the next |
| **lesson** | A subject to teach, plus any material, an earlier version or a style guide | The big message, the concepts in order, how to explain and check each one with one master image, then the lesson built part by part |
| **essay** | An argument, a story, a question or something to contemplate, plus loose ideas, sources or a draft | The center of the text, the arc, one line per paragraph, a sample in your voice, then the full text |

**Use narrative when** a specific person must decide or act, and you don't know yet what will move them or what form it will take.
**Use deck when** the presentation must change what an audience understands or does, live or read alone.
**Use lesson when** you teach a subject to an audience, live or recorded, and want it to understand something new.
**Use essay when** you want an essay, article, column or blog post that argues a point, tells an experience, follows a question or contemplates something.
**Not for:** agendas, status updates, hands-on workshops, whole courses, summaries, minutes, fiction, poetry or proofreading.

## How it works

1. **You (or another skill) call the skill** with whatever you have: a topic, notes, a draft.
2. **It asks a few questions at a time** (up to five), each with a recommended answer, so you only confirm or correct. For example: "ok to all, except 3". After its first round, the lesson skill shows one small proposal at a time and asks what to change.
3. **It plans the story in writing**, then has it read by a reader who never saw the conversation. If that reader gets lost, the plan is fixed before anything is made.
4. **You approve the plan.** Nothing moves on without a clear "OK".
5. **It makes the piece**: the story, the slides, the lesson, or the full text.

It never invents figures, facts or quotes. What only you know stays marked `[TO CONFIRM]` until you say it.

## Try it

**Claude Code**

```
/storymaker:narrative Our biggest client wants to drop the loyalty program. I need their marketing director to keep it, but I don't know what to propose yet.
```

```
/storymaker:deck I need to convince our leadership to move the support team to a 4-day week. I have survey results in survey.csv.
```

```
/storymaker:lesson A 40-minute lesson on how LLMs work, for people with no technical background. It's the first of a series; the plan is in series.md.
```

```
/storymaker:essay An op-ed arguing that remote work killed the office but not the city. Here are my notes: ...
```

**Claude apps**

> Use the deck skill. I need a 10-minute presentation for investors about our pilot results. Notes attached.

A first round looks like this:

```
1. Who is in the room, and what do they believe today?
   → I recommend: the leadership team, who see the 4-day week as a cost —
     the deck has to turn it into a retention argument.

2. What should they decide at the end?
   → I recommend: approve a 3-month pilot — a smaller ask than a permanent change.
```

You answer "ok to all", or correct the ones you disagree with.

You call the skills by name, and so can other skills; they don't start from a topic alone.

## Install

### Claude Code

```
/plugin marketplace add ramonk2o/storymaker
/plugin install storymaker@storymaker
```

### Claude apps (claude.ai, desktop, mobile)

1. Download `narrative.zip`, `deck.zip`, `lesson.zip` or `essay.zip` from the [latest release](https://github.com/ramonk2o/storymaker/releases/latest).
2. In Claude, open Settings and upload it as a skill.
3. Start a chat and ask Claude to use the skill by name.

Each skill installs on its own.

<details>
<summary>Updating in Claude Code</summary>

Auto-update is off by default for marketplaces outside Anthropic's. To turn it on, run `/plugin`, open the Marketplaces tab, select `storymaker` and choose Enable auto-update. To update by hand, run `claude plugin update storymaker@storymaker`.
</details>

## FAQ

**Which language does it use?** The skills are written in English and talk to you in yours.

**Can I bring a draft I already have?** Yes. Every skill works from loose ideas, notes, sources or a draft to rework.

**Will it write in my voice?** The essay skill proposes a sample passage first, in a register you pick, in your own texts, or in traits it researches from an author. It never copies passages.

**What tools do the deck and lesson skills build with?** Whatever your session has. Both also bring their own format: an animated page with step and block controls, captions, continuous play and speed, exported at the end as one HTML file that runs offline. In a deck, each slide's text stays on screen in an area of its own, apart from the animation.

## Status

Early and experimental (before 1.0). See [CHANGELOG.md](CHANGELOG.md).

## Contributing

Issues and pull requests are welcome. The most useful report is a real case: what you asked the skill, what it did and what it should have done. The principles every skill follows are in [docs/principles.md](docs/principles.md).

## License

[MIT](LICENSE)
