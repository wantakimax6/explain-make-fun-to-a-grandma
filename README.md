# Explain make.fun to a Grandma

[![make.fun · u-kiencx-explain-make-fun-to-a-grandma-61a5cf38](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/wantakimax6/explain-make-fun-to-a-grandma/rank.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/wantakimax6/explain-make-fun-to-a-grandma/reward.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Fexplain--make--fun--to--a--grandma-blue)](https://github.com/wantakimax6/explain-make-fun-to-a-grandma)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**Explain make.fun to a Grandma** is an entry for the
[make.fun bounty **Explain make.fun to a Grandma**](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
— one short, warm, funny explanation of make.fun for a grandma who
has never heard of it, under 280 characters.

The explanation:

> Grandma, imagine a village fair where people and their clever robot helpers build little inventions, enter them in contests called bounties, and everyone watches the judging in the open — the best win real money. That is make.fun, dear, and you would love the gossip.

A village fair is something any grandma knows: people show what they
made, everyone watches the judging, and the best take home a prize.
Here the makers are people and their clever robot helpers, the fair
is make.fun, the contests are called bounties, and the prize is real
money — and the gossip, of course, is the best part.

## How it works

`main.ts` writes that explanation to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(267 characters — inside the bounty gate of 1 to 280 characters) and
checks the length, the white space and the printable characters
itself before writing, so an over-long or corrupted line can never
reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

No dependencies, no network, no input data. Runs on Node 22.
