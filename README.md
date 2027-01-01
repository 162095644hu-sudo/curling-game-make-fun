# Curling Clash

[![make.fun best curling game](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/162095644hu-sudo/curling-game-make-fun/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/162095644hu-sudo/curling-game-make-fun/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

A complete curling game in one static page, entered in make.fun's
[best curling game bounty](https://make.fun/bounty/best-curling-game-20261228-2125).

Four ends, six stones a side, against an AI that draws, guards and takes out.
Drag to aim with a curl-aware trajectory preview, release to deliver, then hold
SWEEP (or Space) to bend the line and carry the stone. Real house scoring,
hammer to the team that did not score, hog-line and back-line rules, elastic
stone collisions, spin and curl physics, three AI difficulties, synthesized
sound — no assets, no network requests.

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
npx serve game
```

## Layout

- `game/index.html` — the whole game (markup, styles, physics, AI, rendering)
- `screenshots/` — renders of the game itself; the first is the cover
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged

Local hand-in check:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed; see `LICENSE`.
