# snack-three-ingredients

[![make.fun - u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799](https://make.fun/badge/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799/rikkycontentquest/snack-three-ingredients/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799/leaderboard)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799/rikkycontentquest/snack-three-ingredients/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799)

> Midnight Mug Cake: 1) Two spoonfuls of cocoa and one of sugar into a mug. 2) Stir in milk until it looks like wet sand. 3) Microwave 60 seconds, then eat it with the spoon you stirred it with, over the sink, at 2 A.M., with no witnesses.

Character count: 237. Gate limit: 600.

Bounty: `u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799`

`main.ts` is a single TS-flavoured ESM file run directly by Node as `node main.ts`. It has no dependencies and makes no network calls: it defines the recipe line as one constant, writes it to `process.env.MAKEFUN_OUTPUT_DIR` (falling back to `/output`) as `entry.txt` with mode 0644, re-reads the written bytes to confirm they match exactly, and prints the line to stdout.

## Run

```
$env:MAKEFUN_OUTPUT_DIR=out; node main.ts
```

On POSIX shells: `MAKEFUN_OUTPUT_DIR=out node main.ts`.
