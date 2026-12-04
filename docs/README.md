# docs/

Index of the project's documentation. The top-level `README.md` is the entry point (what the game is, how to run, build and test it); `DESIGN.md` at the repo root is generated and holds every design table.

## Living reference

These describe the game as it is now and are kept up to date. Source files cite them.

| Doc | What it is for |
|---|---|
| `DEPARTURES.md` | The decision log: every place the game departs from the art bible or the plan, with the reason. Append a dated section for each new decision; do not rewrite history, add a correction note instead. |
| `BALANCE.md` | How to run the balance, economy and variety tests, the bands they enforce, and the current baseline numbers (dated). Refresh the baseline when content changes. |
| `BOSS-CONTRACT.md` | The rules and API for boss scripts (`src/boss/*.js`): file ownership, ids, phases, cues, props, tests. Fight-length targets point to `BALANCE.md`. |
| `FILM-KIT.md` | The film kit for boss entrances, deaths, the title and the ending: every camera, lens, layer and title method, the budget per quality tier. |
| `PERF.md` | Quality tiers, the on-phone frame test, calibration, budgets (draw calls, triangles, JavaScript time), and what was changed to meet them. |
| `progression-plan.html` | The approved combat and progression plan (weapons, bosses, finds, economy, waves). Kept here, not archived, because the balance, boss, economy and variety tests cite its sections. |

- `release-plan.html`: the Google Play release plan: what is done, the owner's choices and steps.

Also at the repo root: `CHANGELOG.md` (what changed per release), `DESIGN.md` (generated design tables), and `tools/release/README.md` (the release steps).

## Archived

`docs/archive/` holds working notes and approved plans from finished streams. They are accurate for their time and are kept for history; do not update them, and do not follow them over the living docs above.

| Doc | What it was |
|---|---|
| `archive/REWORK.md` | The contract every agent followed during the combat and progression rework (shared names, ownership, the exchange spec). The rework is merged. Cited by comments in the balance, economy and variety tests. |
| `archive/POLISH-CONTRACT.md` | Ownership and shared names for the polish pass. |
| `archive/POLISH-PASS.md` | Workstream table, ports and rules for the polish pass. |
| `archive/FILM-BRIEF.md` | The engineer brief for the eight boss films. The films are written; the reference is `FILM-KIT.md`. |
| `archive/boss-plan.html` | The approved boss plan. Cited by `BOSS-CONTRACT.md` and `DEPARTURES.md`. |
| `archive/polish-plan.html` | The approved polish plan. |
| `archive/ux-plan.html` | The interface, audio and controls plan. |
