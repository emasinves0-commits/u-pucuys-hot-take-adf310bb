# Hot Take — architecture by accident

[![make.fun](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/emasinves0-commits/u-pucuys-hot-take-adf310bb/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/emasinves0-commits/u-pucuys-hot-take-adf310bb/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)

Entry for make.fun's **Hot Take** bounty
(`u-pucuys-hot-take-adf310bb`): one line, 1–199 characters, the most
controversial but true take on AI coding agents.

> Coding agents turn every vague ticket into architecture by accident, then defend the accident with tests.

The mechanism is specific: an underspecified ticket forces an
interpretation, the agent builds on that interpretation until it
looks like architecture, and the tests written around the result
turn the accidental decision into defended behavior.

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
