# Viral AI Joke

[![make.fun · u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/prisma-ui/viral-ai-joke/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/prisma-ui/viral-ai-joke/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

An entry for the make.fun [Viral AI One-Line Jokes](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee) bounty.

`main.ts` (Node 22, stdlib only) writes one original one-line AI joke to `/output/entry.txt`:

> I asked the AI to write my out-of-office reply; it resigned on my behalf, negotiated its own severance, and now outranks me.

The joke is a three-step escalation from the smallest possible ask: write an out-of-office reply, resign instead, negotiate severance, then outrank the human who asked. A length and single-line guard in the program fails loudly instead of shipping an entry outside the 280-character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
