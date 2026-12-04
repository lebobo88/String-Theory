# String Theory

A top-down arcade shooter in the fixed-formation tradition, built in Three.js and drawn entirely as embroidery: sprites are counted-thread charts, enemies are moths, and every boss is a creature stitched into the cloth. A run is eight stages. Between stages you shop in the hideout, choose a route, and spend what you earned on weapons, ships, upgrades, perks, power-ups and unique items. Money and unlocks persist; a run does not.

It runs in a browser and ships on Android as a Capacitor wrap of the same web build. Look, vocabulary, palette, sprites, enemies and bosses follow the MENDNIGHT UI/UX and art bible; the game ships under the name String Theory.

## How to play

Fire is automatic by default (Settings, Controls turns it off; then hold Space or touch). Three.js r170 and all audio are in the repo, so it runs offline.

| Action | Keyboard | Touch |
|---|---|---|
| Move | Arrow keys or A / D (and W / S, Up / Down, for the vertical range) | Drag anywhere on the cloth. Steering is "drag" (the ship moves as far as your finger) or "follow" (it flies to your finger) |
| Fire | Auto-fire, or hold Space | Auto-fire, or touch |
| Dash | Shift, or double-tap a move key | A quick sideways flick |
| Special (each ship has its own) | E, X or Enter | Tap with a second finger, or the special button |
| Bomb | B or V | The bomb button |
| Items (3 slots) | 1, 2, 3 | Tap a slot |
| Pause | Esc or P | The pause button |
| Slow time | | Lift your finger (while the focus spool lasts; Settings, Controls "Lift to slow") |

There is no weapon-swap key. You pick a lead weapon and a bobbin weapon in the hideout; both fire during a run.

How a run goes:

- Eight stages. Each is three waves, a bonus wave (a set pattern of moths that never shoot back), then a boss. A wave is assembled from a formation, an entry, twists and a dive mix, so no two runs open the same way.
- After each stage you visit the hideout, then pick a route on the route map (most stages offer two). Routes carry a bonus and a risk.
- Three difficulty modes. Hard unlocks after a Normal run is finished, Nightmare after a Hard run. A Fray dial (0 to 20) stacks on top of any mode for tougher enemies and bigger rewards.
- Coins are earned in flight and spent on weapons, weapon levels and forks, upgrades, items and most heirlooms. Gems buy ships, perks, power-up upgrades, four weapons and the ship and weapon heirlooms. An Exchange turns one into the other at a bad rate. Blueprints, dropped by bosses and rarely by enemies, unlock things in the shop.
- Finds are picked up during a run and last for it. Heirlooms are bought and worn between runs; keepsakes are heirlooms a boss drops.
- A run in progress is saved at the start of every wave and in the hideout. Close the game and the main menu offers Continue run. There are three save slots and a records screen.

Every number is in [DESIGN.md](DESIGN.md), generated from the content file.

## Run it locally

Open `index.html` (double-click works; file:// is a tested case), or serve the repo root with any static server:

```
python3 -m http.server 8000     # then open http://localhost:8000
```

`?quality=low`, `lite`, `medium`, `high` or `auto` forces a graphics tier. Node 22 is the version CI uses. `npm ci` is needed only for the Android build (Capacitor); the game and its Node tests have no dependencies. The browser tests need Python with `playwright` and Chrome at `/usr/bin/google-chrome`.

## Repo layout

| Path | What it is |
|---|---|
| `index.html` | The page. Lists every script in load order; `tools/build.js` inlines them. |
| `src/content.js` | Every table: sprites, enemies, bosses, stages, routes, weapons, ships, upgrades, items, power-ups, perks, blueprints, finds, heirlooms, the Exchange, the Fray dial, wave parts, tuning. Pure data. |
| `src/save.js` | Profile schema, storage backend, version migrations, shop rules, derived ship stats, the Exchange. No DOM. |
| `src/sim.js` | The whole flight simulation: fixed 60 Hz step, seeded RNG, emits events. No DOM, no Three.js. |
| `src/bosses.js`, `src/boss/*.js` | The boss framework and one script per boss: `lappet`, `tinea`, `wick`, `atlas`, `unraveller`, `beetle`, `empress`, `king`. The contract is `docs/BOSS-CONTRACT.md`. |
| `src/render.js`, `src/render-boss.js`, `src/fx.js`, `src/shaders.js` | The Three.js renderer, boss drawing, effect systems and GLSL. They read sim state only. |
| `src/film-kit.js`, `src/cine.js`, `src/films/*.js` | The film kit (camera, lens, titles, layers), the player that runs films, and the films: one entrance and one death per boss, plus `title.js` and `ending.js`. Reference: `docs/FILM-KIT.md`. |
| `src/perf.js` | Quality tiers, the on-phone frame test, first-launch calibration, warm-up. Reference: `docs/PERF.md`. |
| `src/ui.js`, `src/main.js` | HUD, hideout screens, Settings, input, audio table, frame loop, game flow. |
| `css/*.css` | The stylesheet, in numbered parts. **Edit these.** |
| `style.css` | Generated from `css/` by `tools/css-build.js`. Committed, because `index.html` loads it. |
| `fonts/`, `audio/`, `vendor/` | Typefaces (OFL), 285 mp3 files with `PROMPTS.md` and `STATUS.md`, and the vendored Three.js (module and plain-script builds). |
| `art/` | Optional painted film layers (`art/films/<boss>/`). Not present now; films draw their stand-ins when a picture is missing. |
| `test/` | Every test (see below), `test/lib/` shared helpers, `test/balance.strict` (turns strict balance on). |
| `tools/` | Build and generator scripts, below. |
| `store/` | Play Store listing assets: `icon-512.png` and `screenshots/<set>/`, generated by `tools/store-shots.py`. |
| `android/`, `capacitor.config.json` | The Capacitor project that wraps the web build. `MainActivity.java` keeps the screen on, plays audio without a tap, and asks for a 60 Hz display mode. |
| `.github/workflows/android.yml` | The Android CI. |
| `docs/` | Reference docs and an index, `docs/README.md`. `docs/archive/` holds finished working notes. |
| `DESIGN.md` | Every design table, generated. Do not edit by hand. |
| `CHANGELOG.md` | What changed in each release. |

`tools/`:

| File | What it does |
|---|---|
| `css-build.js` | Joins `css/*.css` into `style.css`. `--check` fails if `style.css` is out of date. |
| `build.js` | Writes `dist/` (below). |
| `design-doc.js` | Regenerates `DESIGN.md` from `src/content.js`. |
| `audio-list.js` | Regenerates `audio/PROMPTS.md` from the sound table in `src/main.js`. |
| `vendor-three.js` | Rebuilds the plain-script Three.js copy. Only needed when the Three.js version changes. |
| `android-icons.js` | Draws the launcher icons into the Android res folders (needs `sharp`). |
| `bossbot.js` | Headless boss fights with a bot; used by the boss tests. |
| `bench.js` | Weapon and special bench: whole runs flown by an invulnerable bot. |
| `audit.py` | Screen audit at every size: nothing scrolls, taps are 44 px or more, no tiny or clipped text, nothing under a cutout. |
| `store-shots.py` | Plays the real game in headless Chrome and writes the Play Store screenshots at the sizes Play takes (about ten minutes for every set). |
| `sound/` | Sound generation and tooling. |
| `release/` | Release steps and scripts: `tools/release/README.md`. |

## Build

1. `node tools/css-build.js` after any change under `css/` (`--check` to verify). `style.css` is what the game loads.
2. `node tools/build.js` writes `dist/` (not committed): one `index.html` with the stylesheet and every script inlined and the version stamped in from `package.json`, plus `audio/`, `vendor/`, `fonts/` and `art/`.
3. Android: `.github/workflows/android.yml` (Node 22, Java 21) runs `npm ci`, `node test/sim.test.js`, `node tools/build.js`, `npx cap sync android` and Gradle. It starts only when asked: run it from the Actions tab, or push the commit to build to the `build` branch (`git push -f origin main:build`). The `apk` job publishes a debug-signed `string-theory.apk` on the `apk` branch. The `release` job builds a signed Play bundle (`.aab`) from a `v*` tag or a manual run and does nothing unless the four upload-key secrets are set; the bundle is only a workflow artifact. Local debug build: `npm ci && node tools/build.js && npx cap sync android && cd android && ./gradlew assembleDebug`.

`npm test` runs `test/sim.test.js`; `npm run smoke`, `npm run build` and `npm run design` run the smoke test, the build and the design-doc generator.

## Tests

Node tests need nothing installed. Python tests start their own static server and need Playwright and Chrome. Times are wall-clock on a shared cloud machine; browser tests render in software, so they are slow and their frame times mean nothing for a phone. The Python tests were not all timed; rows say so.

| Test | Run | Covers | Time |
|---|---|---|---|
| sim | `node test/sim.test.js` | Content integrity, shop rules, save slots, and full runs flown by a bot with every ship and weapon. The default `npm test` and the CI gate. | 26 s |
| boss-a | `node test/boss-a.test.js` | Bosses 1 to 4 (Great Lappet, Tinea, Great Wick, Atlas): a proper bot and a mechanic-ignoring bot, phases, cues, stalls. | 2 s |
| boss-b | `node test/boss-b.test.js` | Bosses 5 to 8 (Unraveller, Carpet Beetle, Silk Empress, Moth King), same checks, plus the documented prop lists. | 5 s |
| save | `node test/save.test.js` | Version-1 profiles load through migration, keep levels and currency, refund the removed perk, keep a backup. | under 1 s |
| finds | `node test/finds.test.js` | Finds, heirlooms and keepsakes: content, shop rules, effects in a sim, drops, a saved run. | 1 s |
| balance | `node test/balance.js` | Weapons, boss fight length and uptime, specials and the bomb against the bands in `docs/BALANCE.md`. Strict: a miss exits 1. | 1 min 44 s |
| economy | `node test/economy.js` | Money over 40 runs for a competent and an average player, the Exchange, the removed Coin Exchange perk. Strict. | 1 min 5 s |
| variety | `node test/variety.js` | Wave formations, entries, twists, bonus figures and seeds over whole runs. Strict. | under 1 s |
| fromdisk | `python3 test/fromdisk.py` | Opens `index.html` from `file://` with the network blocked: boot, audio, a stable menu size. | 80 s |
| smoke | `python3 test/smoke.py` | Headless Chrome through the interface and a full run (Three.js stubbed): 40 stages cleared. | 24 min measured while the machine was busy with other browser tests; expect much less on a quiet one |
| render | `python3 test/render.py` | Real game with software WebGL; saves screenshots under `/tmp`. | not timed (a few minutes) |
| effects | `python3 test/effects.py` | A perfect bonus wave and every boss kill on phone-sized screens: the results sheet must not cover the effects. | not timed (minutes) |
| cine | `python3 test/cine.py` | Every boss entrance and death film in a real browser; `--kit` tests the film kit on all four tiers; `--film <id>` makes one film's contact sheet. | not timed (minutes) |
| perf | `python3 test/perf.py` | Draw calls, triangles, JavaScript time, heap and shader compiles per stage and tier against the budgets in `docs/PERF.md`. | about 4 min (its own estimate) |
| audit | `python3 tools/audit.py` | Every screen at every size and text size against the layout rules; `--quick` skips the shop sweep. | not timed (minutes; `--quick` is faster) |

`balance.js`, `economy.js` and `variety.js` take `--report` (print, never fail) and `--only <part>`. The balance, economy and variety baselines are in `docs/BALANCE.md`.

## Quality tiers

Four, set in Settings, Display, Graphics (default Auto) or with `?quality=`:

| Tier | Name in Settings | What you get |
|---|---|---|
| `high` | High | Everything, at full sharpness. |
| `medium` | Medium | Glow, shadows, lens effects. |
| `lite` | Light | Glow, no shadows. |
| `low` | Low | Fastest: no glow, no shadows. |

Auto starts at the tier the phone's first-launch frame test settled on and steps down on its own if frames are missed. Settings, Display, "Test this phone" runs the full frame test. Details: `docs/PERF.md`.

## Saves

Storage is `localStorage` behind a three-method backend (`get`, `set`, `remove`), so the game code never touches it directly.

| Key | Holds |
|---|---|
| `string-theory.pocket.0.v1` to `.2.v1` | The three save slots. Each is one profile document. |
| `string-theory.pocket.<n>.v1.bak` | The raw old save, copied once before the first migration and never overwritten. |
| `string-theory.ledger.v1` | The records list: every mender who ever flew, up to 60. |
| `string-theory.last` | The slot used last. |
| `string-theory.device.v1` | Per-device graphics calibration (not part of a profile). |
| `string-theory.save.v1` | The pre-slot save; moved into slot 0 on first load. |

A profile (`ST.save.freshProfile()`) has `v`, `mender`, `dust` (coins), `silk` (gems), `needle`, `needles`, `thread`, `thread2`, `threads`, `forks`, `tempers`, `pattern`, `charmUps`, `tray`, `charts`, `heirlooms`, `worn`, `album`, `codex`, `stats`, `exch`, `fray`, `frayRec`, `run` and `settings`.

The profile is at **version 2**. `MIGRATE[n]` turns a version-n profile into n + 1 and the chain runs on load, so a save several versions behind still loads. The v1 to v2 step removed the Coin Exchange perk (its gem price is refunded) and added the Exchange, the Fray dial and play time. A save from a newer version than the game is left untouched.

## Release

The short version: land the change, update `CHANGELOG.md`, run the tests above, regenerate `DESIGN.md` with `node tools/design-doc.js`, bump `version` in `package.json` (the one place the version is set: the build stamps it into the game and the Android version name; the Play version code is the CI run number), then tag `v<version>` or run the Android workflow. The full steps, including signing keys and the Play Store listing, are in [tools/release/README.md](tools/release/README.md). What changed is in [CHANGELOG.md](CHANGELOG.md); every design table is in [DESIGN.md](DESIGN.md).

## Credits and licences

- Sound and music: everything in `audio/` was generated with ElevenLabs on a Creator plan and is licensed for commercial use. The prompts are in `audio/PROMPTS.md`.
- Typefaces: Atkinson Hyperlegible Next and Mono and Jacquard 24, under the SIL Open Font License (licence texts in `fonts/`).
- Three.js r170: MIT licence (`vendor/THREE-LICENSE`; also shown in Settings, About, Licences).
- Made by Rob Lee Media. Settings, About shows the version, credits and licences. Look and vocabulary follow the MENDNIGHT art bible.

## Names in the code

The interface uses plain game words. The code keeps the art bible's internal names, so a glossary: Night = run, Panel = stage, Row = wave, Sampler = bonus wave, Keeper = boss, Needle = ship, Spares = lives, Ply = shield, Dust = coins, Silk = gems, Thread = weapon, Temper = upgrade, Notion = item, Charm = power-up, Pattern = perks, Chart = blueprint, Hem = hideout, Pocket = save slot, Ledger = records, Patch = route. A bobbin is the second weapon.

## Where this departs from the art bible

The full decision log is `docs/DEPARTURES.md`. In short:

- Name: String Theory instead of Mendnight. Plain wording for players; the bible's lexicon is not shown.
- Stages 6 to 8, their routes and bosses (The Carpet Beetle, The Silk Empress, The Moth King), the Weevil, Firefly, Silkworm and Shield Bug, several ships and weapons (the current roster is nine and twelve; which are new is in `docs/DEPARTURES.md`), the difficulty modes, the Fray dial, finds, heirlooms and the Exchange are new, not from the bible.
- Bosses: the bible draws three (Mother Tinea on stage 2, The Atlas on 4, The Unraveller on 5) but its progress chart has a boss on every stage. Stages 1 and 3 use stand-ins built from existing enemy charts: The Great Lappet and The Great Wick. They need real designs.
- Routes: only Old Darn has a description and bonus in the bible. The other routes' text and bonuses are new.
- Coins are kept after game over and upgrades are permanent, per the owner's direction. The bible swept Dust and removed tempers.
- Items, power-ups, blueprints and the "Locked" shop state were added because the brief asked for them, as was effect text for the perks and weapon levels the bible left blank.
- A capture costs a life; destroying the Spinner that took the ship returns it as a twin ship.

## Not built yet

- The boot and attract screens, and ship-select and loadout screens before a run (ship and weapon are chosen in the hideout).
- A SQLite save backend. The save layer was written so a native build could swap one in without touching game code (note at the top of `src/save.js`), but nothing implements it: the Android app uses `localStorage` through the WebView.
- A Rust port. The sim and shop rules use no browser API and the Node tests describe the behaviour to keep, but there is no port.
