# String Theory: trailer assets

This branch holds the large files for the launch trailer. It shares no history with `main`; the trailer project itself lives on `main` in `trailer/`.

- `footage/`: all 68 capture shots from `tools/capture` (60 fps H.264), each with its `.events.json` (sound and sim event log) and `.sheet.png` contact sheet.
- `deliverables/`: the final renders. The two 1080p masters are over GitHub's 100 MB file limit, so each is split into parts. Join them with:
  `cat StringTheory_LaunchTrailer_1080p60.mp4.part-* > StringTheory_LaunchTrailer_1080p60.mp4`
  Check the result against `SHA256SUMS`.

Get only this branch, without the game's history:

    git clone --single-branch --branch trailer-assets https://github.com/lebobo88/String-Theory.git st-trailer-assets

Then link or copy `footage/` to `trailer/footage/` in a `main` checkout (see `trailer/README.md` there).
