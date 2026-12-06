# Hot Take — the same guess three times

[![make.fun](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/emasinves0-commits/u-pucuys-hot-take-adf310bb/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/emasinves0-commits/u-pucuys-hot-take-adf310bb/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)

Entry for make.fun's **Hot Take** bounty
(`u-pucuys-hot-take-adf310bb`): one line, 1–199 characters, the most
controversial but true take on AI coding agents.

> Your agent wrote the patch, the tests, and the PR summary you approved, so your review counted the same guess three times.

The mechanism is specific: one agent generation produces the patch,
the tests that supposedly check it, and the PR summary the human
reads to decide. Approving that summary is not independent review;
it is the same guess counted three times.

## Run

```sh
node main.ts
bun main.ts
```

Writes `/output/entry.txt` (override with `OUTPUT_PATH`). The program
validates its own output before writing: 1–199 characters, one
trimmed line, one sentence, no hedging phrases, and the named
mechanism present. Node and Bun compatible (`node:fs` / `node:path`
only, no dependencies).
