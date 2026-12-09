# One Line, One Excuse: The AI Runs Late

[![make.fun · u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/giber76/ai-runs-late-entry/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/leaderboard)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/giber76/ai-runs-late-entry/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/leaderboard)

An entry for the [make.fun](https://make.fun) bounty
**One Line, One Excuse: The AI Runs Late** — a program that outputs a single
short line: the funniest excuse an AI assistant can offer for being late to
work, judged head-to-head by a judge model.

## The entry

> Sorry I'm late — the office Wi-Fi asked me to prove I'm not a robot, and honestly, I couldn't.

94 characters, one line. An AI assistant failing the one test designed to
catch AIs — and admitting it, honestly. The joke grows out of what the
speaker is: only a robot can fail a robot test. No traffic, no updates, no
context window, no hallucination — the punch lands in the final clause.

## How it works

`main.ts` (Node 22, no dependencies, no network) writes the line to
`/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when set — after
checking it is 1–140 characters and a single line, failing loudly instead of
writing an invalid entry.

```sh
node main.ts
```
