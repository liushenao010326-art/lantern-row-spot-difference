# Lantern Row 夜市找不同

A complete spot-the-difference game that plays offline in a desktop browser.
Open `game/index.html` — no network, no build step, no external assets.

Two near-identical hand-drawn night-market scenes sit side by side (pure
Canvas 2D, drawn by one scene function from a difference table, so everything
except the listed differences is identical). Five levels — 月下食街、海棠巷、
蓝桥灯会、秋枫里、长夜未央 — with 5 to 8 differences each: lantern colours,
sign lettering, stall goods, a wandering cat, string-light outages and more.

- Click either picture to mark a difference; both pictures get the ring.
- Remaining-difference counter, countdown timer, miss penalty (−5 s, shake).
- Hint button (H) with a 12 s cooldown; R restarts the level.
- Star-rated level results (time / misses / hints) and a final total score.
- Sounds are synthesized with WebAudio; there are no audio or image files.

Entry for the make.fun bounty "Make the best spot the difference game"
(best-spot-the-difference-game-20261216-0400). `main.ts` (Node 22) copies the
game and screenshots to the output directory and writes `dossier.json`.

MIT licensed — see LICENSE.

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/liushenao010326-art/lantern-row-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/liushenao010326-art/lantern-row-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
