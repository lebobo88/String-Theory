# Launch trailer

The String Theory launch trailer, built with the `game-trailer` skill in the RLMvideo repo
(`skills/game-trailer`, brand pack `brands/string-theory`).

## What's here

| Path | What it is |
|---|---|
| `project.json` | The whole edit: shots, cards, transitions, score layers and deliverables. All paths are relative to this folder. |
| `beat_sheet_launch.md`, `beat_sheet_loop.md` | Shot-by-shot timing of the 16:9 cut and the 9:16 loop. |
| `cue_sheet_launch.md`, `cue_sheet_loop.md` | Cue times against the composed score. |
| `music_brief.md` | The prompts the score was composed from (ElevenLabs Music). |
| `music/` | The composed score: `launch_a.mp3` and `loop_a.mp3` are used; the `_b` takes are the alternates. |
| `fonts/` | Jacquard 24 and Atkinson Hyperlegible Next, with their OFL licences. |
| `footage/` | Not in `main`. Get it from the `trailer-assets` branch (below). |
| `build/` | Not committed. Everything the pipeline writes: card graphics, the mixed score, renders, QC. |

The final renders are on the `trailer-assets` branch, in `deliverables/`.

## Get the footage

The 68 capture shots (about 1.1 GB) are on the `trailer-assets` branch, which has no shared history with `main`.
Fetch just that branch, then link its `footage/` here:

    git clone --single-branch --branch trailer-assets https://github.com/lebobo88/String-Theory.git ../st-trailer-assets
    ln -s ../../st-trailer-assets/footage trailer/footage        # Windows: mklink /D trailer\footage ..\..\st-trailer-assets\footage

Or re-shoot it: `tools/capture/capture.py --all --check` (deterministic, about 7 hours on 2 CPUs; see `tools/capture/README.md`).

## Rebuild

You need Python 3 with Pillow and numpy, ffmpeg, and a checkout of the RLMvideo repo.

    T=path/to/rlmvideo/skills/game-trailer/scripts/trailer_cli.py
    P=trailer/project.json
    python3 $T cards  --project $P      # title cards, boss plates, slate, thumbnail title
    python3 $T score  --project $P      # mix the score layers and SFX hits
    python3 $T cut launch --project $P  # also: cut play, cut loop
    python3 $T deliver --project $P     # loudness master and encodes
    python3 $T qc --project $P          # store rules, hit sync, phone-size checks

`python3 $T all --project $P` runs the lot. Renders take several minutes each, so run them in the background.
Game sound effects come from the game's own `audio/` folder.
