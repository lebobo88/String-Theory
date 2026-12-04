# Footage capture

Records named shots from the game itself as 60 fps H.264 video, for the launch trailer. Not screen recording: the game's frame loop is
replaced by one that advances exactly 1/60 s per captured frame, so slow software drawing makes a shot take longer to make but never
changes how it looks.

    python3 tools/capture/capture.py --list
    python3 tools/capture/capture.py gameplay-bomb boss-greatwick-entrance     named shots, in the order given
    python3 tools/capture/capture.py --all                                       everything in shots.json
    python3 tools/capture/capture.py --match weapon-                             every shot with this in its name
    python3 tools/capture/capture.py NAME --seconds 3 --check                    a short test take with the frame-pacing check
    options: --out DIR (default /home/claude/trailer-footage)  --port 8873  --progress FILE  --skip-done  --shotlist FILE

Needs playwright, Pillow, numpy, ffmpeg and Chrome at /usr/bin/google-chrome. One Chrome at a time (two CPUs). Nothing is written into the
repo; footage is not committed.

## Output (per shot, in /home/claude/trailer-footage)

- `<shot>.mp4`: H.264 CRF 16, preset veryfast, yuv420p, 60 fps, 1920x1080 or 1080x1920.
- `<shot>.events.json`: for the editor. `sounds` are every sound the game would play (name, gain, rate) with `t` in seconds from the first
  frame, after the game's own per-sound throttle; `sim_events` are the sim's events (all but the per-shot `fire` and `hit`) with `t_sec`
  (video time) and `sim` (sim clock); `films` the films that played (id, kind, start, end); `scripted` the scripted inputs as fired;
  also the pacing check when `--check` was given. Film sounds: the game names them in `sounds` too (`in_wick`, `out_king`, kit cues).
- `<shot>.sheet.png`: contact sheet, twelve frames.
- `/home/claude/trailer-footage/progress.log` is written by the full run.

## How it works

1. `capture.py` serves the repo, opens Chrome with `?quality=high&nocalib=1` (high tier, no perf calibration, no debug readouts), waits for
   the shader warm-up, and installs a Playwright fake clock. The page is laid out at half size with device scale 2: 960x540 CSS for
   1920x1080, 540x960 for 1080x1920, so the canvas is the high tier's 2x and every output pixel is real.
2. `page.js` is injected. `CAP.frame()` is one pass of main.js's loop with dt exactly 1/60: one `sim.update` (while flying and no film
   plays), `game.pump` (the game's own event handling), `renderer.sync(sim, 1/60)` (which also steps the film clock), the HUD refresh every
   sixth frame, as in play. The game's own loop and the quality monitor (which slides the resolution) are switched off. CSS animations and
   transitions are paused and set to a virtual clock each frame; the fake clock advances 1000/60 ms a frame (17, 17, 16) so banners,
   toasts and timers last as long as at 60 fps. The sound player is replaced by a logger.
3. For each frame Python calls `CAP.frame()`, takes `page.screenshot` (PNG: canvas plus the film's and HUD's DOM) and pipes it to ffmpeg
   (`image2pipe`).
4. Start state, then the lead-in: frames the game runs before recording (not drawn, clock moving) until a condition holds, so a shot can
   begin at "formation formed", "first dive", "boss can act", "captive on screen", "elite on screen", and so on.

`--check` verifies, per frame, that the sim advanced exactly one step while flying (`bad_sim` 0), that the film clock never ran faster than
1/60 s a frame or backwards (`film_bad` 0; films ease and hold their own clock on purpose, counted as `film_eased` and `film_held`), and
that no two consecutive frames are identical (`dup` 0).

## The autopilot

- Bosses: the repo's own `proper` bot for that boss (`test/lib/bots.js`, which loads `test/boss-a.test.js`; `tools/bossbot.js`), loaded
  into the page with a small `require` shim. The harness's `core.js` builds the profiles (`fullProfile`/`makeProfile`).
- Everything else: a dodging flight bot of the `test/lib/econ.js` family: picks the safest reachable x over bullets, divers and hazards
  predicted 0.8 s ahead, leans toward a captive spinner, an elite or the nearest moth, dashes through a hit it cannot step around. Specials
  fire when the bar is full and there is a crowd or a boss.
- `pilot` options per shot: `god` (default true: shield topped up each frame, never the blinking invulnerability), `special` auto|never,
  `bomb`, `saveBomb` (a bomb inside the last-second window, cancelling the hit), `breaker` (special then bomb to break a boss),
  `seek: "bullets"` (fly into a bullet, for the save), `aim: "center"`, `fire`, `y: "sway"`.
- `actions`: `{t, do: bomb|special|dash|focus|finish|hud}`, `{t, eval: js}`, `{t, ui: [act, arg]}` (a hideout button, e.g. `["fork","chain:0:heavy"]`),
  `{t, click: selector}`. `t` is seconds from the first frame. `finish` lands the last hit on the boss through the sim's own damage call
  (as test/effects.py does), which is how the death films start.

## shots.json

`defaults` merged into every shot; each shot:

    name, note
    res        "1920x1080" | "1080x1920"
    hud        true: the game's HUD (landscape then uses the game's own layout, cloth in a centre column with the side panels)
               false (default): clean; landscape uses layout "full" (cloth canvas fills the 16:9 frame, which is what the films are framed for),
               portrait drops the room the status and item rows reserve
    layout     "game" | "full" to override
    duration   seconds; or film:true with tail (seconds after the film ends) and max (cap): runs to the end of the film that plays
    start      kind: stage {panel 0-7, row 0-2 waves, 3 bonus wave, 4 boss, seed, profile, player{}, sim{}, prep js, lead[]}
                     | title | victory (ending film first) | hideout {tab} | find
               profile: {lead, second, levels ('max' or {id: n}), owned, forks, tempers, perks, charts, dust, silk, needle}; default is every
               weapon at top level with perks, tempers and blueprints
               lead steps: {until: {what, v}, max, skipFilm} or {seconds, skipFilm}; what = simT phase boss-live film-over dive formed entering
               captive elite trace stun sp hitbuf eval
    pilot      see above

The list: title and ending films; 8 boss entrance films and 8 death films (landscape, full cut); gameplay (formation entry, dives, one flight
per stage 1-8, bomb, boss break, last-second save, bonus wave, captive rescue, elite moth, each portrait and/or widescreen); `weapon-<id>` for
the 12 weapons; `special-<needle>` for the 9 ships; the hideout weapons tab and forks; the find choice; the victory page. Portrait boss films
are not in the list: add a copy of an entrance shot with `"res": "1080x1920"`.

## Known limits

- Landscape with the HUD on is the game's own layout: the cloth is a portrait column with the HUD panels either side, as on a tablet.
- Weapons at the top level kill a formation in a few seconds; shots meant to run long (bomb, break, save) use a weak build.
- Speed on this machine (software GL): about 0.5 s a frame widescreen, 0.8-0.9 s a frame upright, plus about 8 s setup a shot.
