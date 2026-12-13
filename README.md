[![make.fun · u-azazex-your-game-character-s-one-line-yelp-review-d1c01153](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-game-character-s-one-line-yelp-review-d1c01153) [![rank](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/syarifuddin14okt-svg/make-fun-gamechar-yelp-01/rank.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/leaderboard) [![reward](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/syarifuddin14okt-svg/make-fun-gamechar-yelp-01/reward.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)

# Your Game Character's One-Line Yelp Review of How You Play

> ★★☆☆☆ Would not respawn here again: he checks every empty chest twice for loot, then dies to the same trap carrying 47 potions saved 'for later.' The trap knows us.

## Why it works

The joke is told from inside the save file: the character is not reviewing a
game, he is reviewing his employer. Two stars is the perfect Yelp register —
not rage-quit furious, just tired and specific. The concrete habit does the
heavy lifting: double-checking empty chests while hoarding 47 potions for a
"later" that never comes is instantly recognizable to anyone who has played
an RPG. Dying to the *same* trap turns the complaint into a pattern, and the
closing tag — "The trap knows us" — lands as the weary punchline of someone
who has respawned there far too often.

## Run

Requires Node.js 22 or newer. No dependencies.

```sh
node main.ts
```

This validates the line (single line, trimmed, 1–199 characters, opens with a
5-character ★/☆ rating, single spaces), writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), and prints the
line with its character count.

To write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT
