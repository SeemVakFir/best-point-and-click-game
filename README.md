# Last Kopi at Warung Senja

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/SeemVakFir/best-point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/SeemVakFir/best-point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A point-and-click game for the [make.fun "Make the best point and click game" bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000). It runs in a desktop browser from static files, with no network request.

## The game

Warung Senja, a little kopi warung in Jakarta, closes tonight — Pak Tono retires after thirty years. You are Rani, a night-shift ojek driver, and one last customer remains: Bu Ratna, who wants her usual kopi tubruk before the 9pm bus.

The stove is cold, the sugar jar is empty, and Mochi the cat knows something. Light the stove, boil the kettle, fill the cup, sweeten it, and serve it before the bus leaves. Pak Tono and Bu Ratna remember what you did — serve it plain and Bu Ratna will let you know.

## How to play

- **Click** objects to examine or use them. Hotspots glint; hover to see what answers back.
- **Click an inventory item**, then click where to use it (matches on the stove, sugar in the cup, kopi to Bu Ratna).
- **Talk** to Pak Tono, Bu Ratna, and Mochi — the cat gives up its secret on the third pat.
- `R` restarts, `M` mutes, `Esc` deselects, `1–9` select inventory items.

## Files

- `game/` — the playable game: `index.html` plus ES modules under `game/src/` (one job per file: config, state, dialogue, puzzles, render, input, audio, screenshots, main). All art is drawn in code on canvas; all sound is synthesized with Web Audio. No external files, no network.
- `screenshots/` — 3 screenshots of the game running in desktop Chrome.
- `main.ts` — the entry program: copies `game/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library.
- `vendor/makefun-game.ts` — the kit's library, unchanged.

## License

MIT — see `LICENSE`.
