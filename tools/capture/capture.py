#!/usr/bin/env python3
"""String Theory footage capture: named shots from the game itself as smooth 60 fps video (see README.md).

  python3 tools/capture/capture.py --list
  python3 tools/capture/capture.py gameplay-bomb boss-greatwick-entrance      named shots
  python3 tools/capture/capture.py --all                                       the whole shot list
  python3 tools/capture/capture.py --match boss-                               every shot whose name contains this
  python3 tools/capture/capture.py x --seconds 3 --check                       a shorter take, with the frame-pacing check

Not screen recording: the game's frame loop is replaced by one that steps the sim and the film clock exactly 1/60 s per captured frame
(tools/capture/page.js), draws, takes the picture and moves a fake clock on 1000/60 ms. Software drawing speed changes how long a shot
takes to make, never how it looks. Frames go straight to ffmpeg (image2pipe, H.264 CRF 16, veryfast, yuv420p, 60 fps).
Output (default /home/claude/trailer-footage, outside the repo): <shot>.mp4, <shot>.events.json (sim events and the sounds the game
would play, with times), <shot>.sheet.png (contact sheet). Needs playwright, Pillow, numpy, ffmpeg and Chrome at /usr/bin/google-chrome."""
import argparse, io, json, os, subprocess, sys, time, datetime
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
CHROME = dict(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', '--mute-audio'])
# Two layouts, both drawn at a device scale of 2 so the page is laid out at half the output size (the game's own landscape and upright
# layouts; the canvas is 2x, the high tier's cap, so every output pixel is a real one).
RES = {'1920x1080': (960, 540), '1080x1920': (540, 960), 'landscape': (960, 540), 'portrait': (540, 960)}
SRC = {'core': 'test/lib/core.js', 'bots': 'test/lib/bots.js', 'boss-a.test': 'test/boss-a.test.js', 'bossbot': 'tools/bossbot.js', 'econ': 'test/lib/econ.js'}


def log(msg, fh=None):
    line = f'{datetime.datetime.now().strftime("%H:%M:%S")} {msg}'
    print(line, flush=True)
    if fh: fh.write(line + '\n'); fh.flush()


def load_shots(path):
    d = json.load(open(path))
    defaults = d.get('defaults', {}); out = []
    for s in d['shots']:
        m = json.loads(json.dumps(defaults)); m.update(s)
        for k in ('pilot', 'start'):   # one level of merging for the dicts
            if k in defaults and k in s and isinstance(s[k], dict): m[k] = dict(defaults[k], **s[k])
        out.append(m)
    return out


class Encoder:
    def __init__(self, path, fps, w, h):
        self.p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(fps), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16',
                                   '-pix_fmt', 'yuv420p', '-r', str(fps), '-movflags', '+faststart', path], stdin=subprocess.PIPE)
    def write(self, b): self.p.stdin.write(b)
    def close(self):
        self.p.stdin.close(); return self.p.wait()


def contact_sheet(frames, path, title, cols=4):
    """frames: [(label, png bytes)]: twelve evenly spaced, 4 across."""
    from PIL import Image, ImageDraw
    if not frames: return
    ims = [(l, Image.open(io.BytesIO(b)).convert('RGB')) for l, b in frames]
    w0, h0 = ims[0][1].size; tw = 480 if w0 >= h0 else 270; th = round(tw * h0 / w0)
    rows = (len(ims) + cols - 1) // cols; pad, head = 6, 28
    sheet = Image.new('RGB', (cols * (tw + pad) + pad, rows * (th + 18 + pad) + pad + head), (12, 14, 24)); d = ImageDraw.Draw(sheet)
    d.text((pad, 8), title, fill=(230, 223, 208))
    for i, (l, im) in enumerate(ims):
        x, y = pad + (i % cols) * (tw + pad), head + pad + (i // cols) * (th + 18 + pad)
        sheet.paste(im.resize((tw, th), Image.LANCZOS), (x, y)); d.text((x + 2, y + th + 3), l, fill=(200, 200, 210))
    sheet.save(path)


class Session:
    """One Chrome, one page at a time (the machine has two CPUs)."""
    def __init__(self, a):
        self.a = a; self.pw = sync_playwright().start(); self.b = self.pw.chromium.launch(**CHROME)
        self.srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(a.port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        time.sleep(1)
        self.src = {k: open(os.path.join(ROOT, v)).read() for k, v in SRC.items()}
        self.page_js = open(os.path.join(HERE, 'page.js')).read()
    def close(self):
        try: self.b.close(); self.pw.stop()
        finally: self.srv.terminate()

    def open(self, shot):
        cw, ch = RES[shot['res']]
        ctx = self.b.new_context(viewport={'width': cw, 'height': ch}, device_scale_factor=2, reduced_motion='no-preference')
        pg = ctx.new_page(); pg.errors = []
        pg.on('pageerror', lambda e: pg.errors.append(str(e)))
        pg.on('console', lambda m: pg.errors.append('console: ' + m.text) if m.type == 'error' and 'Failed to load resource' not in m.text and 'ERR_' not in m.text else None)
        pg.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
        pg.clock.install(time=0)
        # high tier, no frame-test calibration (nocalib), the game's own debug readouts stay off
        pg.goto(f'http://127.0.0.1:{self.a.port}/index.html?quality=high&nocalib=1'); pg.wait_for_selector('.wordmark', timeout=240000)
        try: pg.wait_for_function('ST.Perf && ST.Perf.warmK >= 1', timeout=240000, polling=500)   # the shader warm-up behind the title screen
        except Exception: pass
        pg.clock.pause_at(pg.evaluate('Date.now()') + 200)
        pg.add_script_tag(content=self.page_js)
        pg.evaluate('src => Object.assign(CAP.src, src)', self.src)
        pg.evaluate('o => CAP.init(o)', {'hud': bool(shot.get('hud', False))})
        # layout 'game': the game's own landscape layout (cloth in a centre column, the side panels either side). 'full': the cloth canvas
        # fills the whole 16:9 frame and the side panels are dropped, which is what the films are framed for. Default: full when the HUD is off.
        if not shot.get('hud'):   # no HUD: the cloth is fitted to the whole screen, not to the space between the status row and the item row
            pg.add_style_tag(content='#field{--top:0px!important;--bot:0px!important}')
        lay = shot.get('layout') or ('game' if shot.get('hud') or shot['res'] in ('1080x1920', 'portrait') else 'full')
        if lay == 'full' and shot['res'] in ('1920x1080', 'landscape'):
            pg.add_style_tag(content='#stage{grid-template-columns:1fr!important}#hudL,#side{display:none!important}')
            pg.evaluate('() => CAP.r.resize()')
        return ctx, pg


def start_state(pg, shot, lg):
    """Puts the game in the shot's start state and runs the lead-in (not drawn, not recorded). Returns notes."""
    st = shot['start']; kind = st['kind']; notes = {}
    prof = st.get('profile')
    if kind == 'title':
        notes['title'] = pg.evaluate('CAP.title()')
    elif kind == 'stage':
        notes['stage'] = pg.evaluate('s => CAP.stage(s)', dict(st, profile=prof))
    elif kind == 'hideout':
        pg.evaluate('s => CAP.hideout(s)', dict(st, profile=prof))
    elif kind == 'find':
        notes['find'] = pg.evaluate('s => CAP.find(s)', dict(st, profile=prof))
    elif kind == 'victory':
        pg.evaluate('s => CAP.victory(s)', dict(st, profile=prof))
    else: raise SystemExit('unknown start kind ' + kind)
    pg.evaluate('o => CAP.setPilot(o)', shot.get('pilot', {}))
    # the lead-in: frames the game runs before the camera starts (not drawn; the sim, the particles and the HUD all run as in play, and the
    # fake clock moves on with them, 50 ms for every three frames)
    for step in st.get('lead', []):
        t0 = time.time(); cond = step.get('until'); limit = round(step.get('max', 90) * 60) if cond else round(step['seconds'] * 60)
        skip = bool(step.get('skipFilm', False)); n = 0; ok = not cond
        while n < limit:
            r = pg.evaluate('([c, s, k]) => CAP.leadStep(c, s, k)', [cond, skip, 3])
            n += r['n']; pg.clock.run_for(50) if r['n'] == 3 else None
            if r['ok'] and cond: ok = True; break
        notes.setdefault('lead', []).append({'step': step, 'frames': n, 'wall': round(time.time() - t0, 1)})
        if not ok: raise RuntimeError('lead-in never reached ' + json.dumps(step))
    if 'prep' in st: pg.evaluate('(js) => new Function("g","r","CAP","sim", js)(ST.game, ST.game.renderer, CAP, ST.game.sim)', st['prep'])
    return notes


def advance(pg, i):
    """Moves the fake clock one frame on: 17, 17, 16 ms, exactly 50 ms a three frames."""
    pg.clock.run_for(17 if i % 3 < 2 else 16)


def capture_shot(S, shot, a, progress):
    name = shot['name']; fps = 60
    out = a.out; os.makedirs(out, exist_ok=True)
    mp4 = os.path.join(out, name + '.mp4'); t_start = time.time()
    cw, ch = RES[shot['res']]; W, H = cw * 2, ch * 2
    ctx, pg = S.open(shot)
    try:
        notes = start_state(pg, shot, progress)
        pg.evaluate('CAP.begin(true)'); pg.evaluate('() => { CAP.rec = true; CAP.frameN = 0; CAP.log.events.length = 0; CAP.log.sfx.length = 0; CAP.log.films.length = 0; CAP.log.notes.length = 0; CAP.filmOn = false; CAP.simN = 0; }')
        dur = shot.get('duration'); film = shot.get('film')   # film: run to the end of the film that plays, then `tail` seconds
        if a.seconds: dur = min(dur, a.seconds) if dur else a.seconds
        maxf = round((shot.get('max', 40) if film and not a.seconds else (dur or 4)) * fps)
        n_fixed = round(dur * fps) if dur and not film else None
        tail = round(shot.get('tail', 1.0) * fps); film_seen = False; tail_left = None
        t_loop = time.time(); boot = t_loop - t_start
        enc = Encoder(mp4, fps, W, H); thumbs = []; prev = None; stats = {'dup': 0, 'frames': 0, 'sim_steps': 0, 'bad_sim': 0, 'film_frames': 0, 'film_bad': 0, 'film_held': 0, 'film_exact': 0, 'film_eased': 0, 'diffs': []}
        kind = shot.get('shot_type'); times = []; i = 0; last_simN = None; last_ft = None
        import numpy as np
        from PIL import Image
        while True:
            st = pg.evaluate('CAP.frame()')
            png = pg.screenshot(type='png')
            enc.write(png); stats['frames'] += 1
            # pacing check: exactly one sim step per frame while the game runs, exactly 1/60 s of film while a film plays
            if a.check:
                im = np.asarray(Image.open(io.BytesIO(png)).convert('L').resize((W // 8, H // 8)), dtype=np.int16)
                d = float(np.abs(im - prev).mean()) if prev is not None else None; prev = im
                if d is not None:
                    stats['diffs'].append(round(d, 3))
                    if d == 0: stats['dup'] += 1
                if st['filming']:
                    stats['film_frames'] += 1
                    # a film's own clock may be eased (slow-motion ramps, holds) but never runs ahead of 1/60 s a frame or backwards
                    if last_ft is not None:
                        dft = st['film']['ft'] - last_ft
                        if dft > 1 / 60 + 1e-6 or dft < -1e-9: stats['film_bad'] += 1
                        elif dft < 1e-9: stats['film_held'] += 1
                        elif abs(dft - 1 / 60) < 1e-6: stats['film_exact'] += 1
                        else: stats['film_eased'] += 1
                    last_ft = st['film']['ft']
                else:
                    last_ft = None
                    if st['state'] == 'flight':
                        stats['sim_steps'] += st['stepped']
                        if st['stepped'] != 1: stats['bad_sim'] += 1
            if i % 30 == 0: thumbs.append((i, png))
            times.append(round(time.time() - t_start, 2)); i += 1
            advance(pg, i)
            if i % 120 == 0 and progress: progress(f'  {name}: frame {i} ({i / fps:.1f}s of video), {(time.time() - t_loop) / i:.2f} s/frame')
            if film:
                if st['filming']: film_seen = True
                if film_seen and not st['filming'] and tail_left is None: tail_left = tail
                if tail_left is not None:
                    tail_left -= 1
                    if tail_left <= 0: break
                if i >= maxf: break
            elif i >= n_fixed: break
        # a last picture so the sheet shows the end
        thumbs.append((i - 1, png))
        enc.close()
        log_data = pg.evaluate('CAP.log')
        pick = thumbs[:-1]; n = len(pick)
        if n > 11: idx = [round(k * (n - 1) / 10) for k in range(11)]; pick = [pick[k] for k in idx]
        pick = pick + [thumbs[-1]]
        contact_sheet([(f'{f / fps:.2f}s', b) for f, b in pick], os.path.join(out, name + '.sheet.png'), f'{name}  {W}x{H}  {i} frames  {i / fps:.2f}s')
        wall = time.time() - t_start; loop = time.time() - t_loop
        meta = {'shot': name, 'resolution': f'{W}x{H}', 'fps': fps, 'frames': i, 'duration_s': round(i / fps, 4), 'hud': bool(shot.get('hud', False)), 'start': shot['start']['kind'],
                'wall_seconds': round(wall, 1), 'setup_seconds': round(boot, 1), 'seconds_per_frame': round(loop / max(1, i), 3), 'time_unit': 'seconds from the first captured frame',
                'start_notes': notes, 'films': log_data['films'], 'scripted': log_data['notes'], 'sounds': log_data['sfx'], 'sim_events': log_data['events'], 'page_errors': pg.errors[:10]}
        if a.check: meta['pacing'] = {k: v for k, v in stats.items() if k != 'diffs'}; meta['pacing']['min_frame_diff'] = min(stats['diffs']) if stats['diffs'] else None; meta['pacing']['mean_frame_diff'] = round(sum(stats['diffs']) / max(1, len(stats['diffs'])), 3)
        json.dump(meta, open(os.path.join(out, name + '.events.json'), 'w'), indent=1)
        return meta
    finally:
        ctx.close()


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('shots', nargs='*', help='shot names')
    ap.add_argument('--all', action='store_true'); ap.add_argument('--match', default='')
    ap.add_argument('--list', action='store_true')
    ap.add_argument('--shotlist', default=os.path.join(HERE, 'shots.json'))
    ap.add_argument('--out', default='/home/claude/trailer-footage')
    ap.add_argument('--port', type=int, default=8873)
    ap.add_argument('--seconds', type=float, default=0, help='shorten every shot to at most this long (test takes)')
    ap.add_argument('--check', action='store_true', help='frame-pacing check: one sim step (or 1/60 s of film) a frame, no duplicate frames; written into the events file')
    ap.add_argument('--progress', default='', help='append progress lines to this file (the full run writes <out>/progress.log)')
    ap.add_argument('--skip-done', action='store_true', help='skip shots whose .mp4 and .events.json already exist')
    a = ap.parse_args()
    shots = load_shots(a.shotlist)
    if a.list:
        for s in shots:
            d = s.get('duration') or ('film+%.1fs' % s.get('tail', 1.0)); print(f"{s['name']:34s} {s['res']:10s} hud={'on ' if s.get('hud') else 'off'} {d!s:>10}  {s['start']['kind']}  {s.get('note', '')}")
        print(len(shots), 'shots'); return
    byname = {s['name']: s for s in shots}
    # named shots first, in the order given; then --all / --match in file order
    pick = [byname[n] for n in a.shots if n in byname]
    pick += [s for s in shots if s not in pick and (a.all or (a.match and a.match in s['name']))]
    missing = [n for n in a.shots if n not in [s['name'] for s in shots]]
    if missing: raise SystemExit('no such shot: ' + ', '.join(missing))
    if not pick: raise SystemExit('nothing to do: name shots, or --all / --match')
    if a.skip_done: pick = [s for s in pick if not (os.path.exists(os.path.join(a.out, s['name'] + '.mp4')) and os.path.exists(os.path.join(a.out, s['name'] + '.events.json')))]
    os.makedirs(a.out, exist_ok=True)
    fh = open(a.progress, 'a') if a.progress else None
    P = lambda m: log(m, fh)
    for s in pick: s.setdefault('res', 'landscape')
    S = Session(a); t0 = time.time(); done = []; failed = []
    try:
        P(f'capture: {len(pick)} shots -> {a.out}')
        for k, s in enumerate(pick, 1):
            P(f'[{k}/{len(pick)}] {s["name"]} start')
            try:
                m = capture_shot(S, s, a, P)
                done.append(m)
                P(f'[{k}/{len(pick)}] {s["name"]} done: {m["frames"]} frames ({m["duration_s"]}s) in {m["wall_seconds"]}s (setup {m["setup_seconds"]}s) = {m["seconds_per_frame"]} s/frame' + (f' PAGE ERRORS {m["page_errors"][:2]}' if m['page_errors'] else '') + (f' pacing {m["pacing"]}' if 'pacing' in m else ''))
            except Exception as e:
                failed.append((s['name'], str(e)[:300])); P(f'[{k}/{len(pick)}] {s["name"]} FAILED: {str(e)[:300]}')
            fr = sum(m['frames'] for m in done); wl = sum(m['seconds_per_frame'] * m['frames'] for m in done)
            if fr: P(f'  so far: {len(done)} shots, {fr} frames, {wl / fr:.2f} s/frame average, elapsed {(time.time() - t0) / 60:.1f} min')
    finally:
        S.close()
    if failed:   # retry the failures once, at the end
        P(f'retrying {len(failed)} failed shots')
        S = Session(a); retry = [s for s in pick if s['name'] in [n for n, _ in failed]]; failed = []
        try:
            for s in retry:
                try:
                    m = capture_shot(S, s, a, P); done.append(m); P(f'[retry] {s["name"]} done: {m["frames"]} frames')
                except Exception as e:
                    failed.append((s['name'], str(e)[:300])); P(f'[retry] {s["name"]} FAILED again: {str(e)[:300]}')
        finally:
            S.close()
    P(f'capture finished: {len(done)} ok, {len(failed)} failed, {(time.time() - t0) / 60:.1f} min')
    for n, e in failed: P(f'  FAILED {n}: {e}')
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
