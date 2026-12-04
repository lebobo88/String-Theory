"""Store screenshots: the real game in headless Chrome (software WebGL), real moments, at the sizes Google Play takes.

  python3 tools/store-shots.py                 every set (about ten minutes with software drawing)
  python3 tools/store-shots.py phone tablet7   only these sets
  python3 tools/store-shots.py --list          the sets and moments

Sets (CSS size x device scale = pixels written, in store/screenshots/<set>/):
  phone      405x720  x 2.667 = 1080x1920  (9:16)
  tablet7    720x1280 x 1.5   = 1080x1920  (9:16, as Play's tablet rule asks)
  tablet10   900x1600 x 1.6   = 1440x2560  (9:16)
  tablet169  1280x720 x 2     = 2560x1440  (16:9 landscape: Play's tablet rule asks for 16:9 or 9:16, so this is the safe tablet set)
  phoneland  889x500  x 2.16  = 1920x1080  (16:9 landscape phone; 500 CSS px tall is the sideways phone layout)
Moments: title, flight (a formation), boss (a boss with its film still), hideout (the Weapons tab), find (the find choice),
victory (the run-complete screen with its credits) and sampler (a bonus wave). Tablet and landscape sets take five moments.
JPEG, quality 90, no alpha (Play rejects alpha in screenshots). Boss films: the game's own reduced-motion still, the same held frame
test/cine.py --still writes, so the picture is the film's key frame under its title card.
The helpers (boot, moment functions) are imported by other checks: python3 -c "import importlib.util" ... see tools/release/README.md.
Needs playwright, Pillow and Chrome at /usr/bin/google-chrome. AUDIT_PORT-style: STORE_PORT (default 8872)."""
import os, subprocess, sys, time, io, json
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(ROOT, 'store', 'screenshots')
PORT = int(os.environ.get('STORE_PORT', '8872'))
SETS = {  # name: (css w, css h, scale, moments)
    'phone': (405, 720, 2 + 2 / 3, ['title', 'flight', 'boss', 'hideout', 'find', 'sampler', 'victory']),
    'tablet7': (720, 1280, 1.5, ['title', 'flight', 'boss', 'hideout', 'victory']),
    'tablet10': (900, 1600, 1.6, ['title', 'flight', 'boss', 'hideout', 'victory']),
    'tablet169': (1280, 720, 2, ['title', 'flight', 'boss', 'hideout', 'victory']),
    'phoneland': (889, 500, 2.16, ['title', 'flight', 'boss', 'hideout']),
}
CHROME = dict(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
SKIP_FILM = "() => { try { if (window.ST && ST.Cine && ST.Cine.active()) ST.Cine.skip(); } catch (e) {} }"


def serve():
    p = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1); return p


def boot(b, w, h, scale, reduced=False, port=PORT, quality='medium'):
    """A page at this size on the title screen, the title film skipped."""
    ctx = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=scale, has_touch=True, reduced_motion='reduce' if reduced else 'no-preference')
    pg = ctx.new_page(); pg.errors = []
    pg.on('pageerror', lambda e: pg.errors.append(str(e)))
    pg.goto(f'http://127.0.0.1:{port}/index.html?quality={quality}'); pg.wait_for_selector('.wordmark', timeout=90000)
    try: pg.wait_for_function('ST.Cine.active()', timeout=8000)
    except Exception: pass
    pg.evaluate(SKIP_FILM); pg.wait_for_timeout(1200)
    return pg


def rich(pg):
    """A save with some history: a name, coins, gems, weapons and ships to look at, the lesson already taught."""
    pg.evaluate("""() => { const g = ST.game; g.openPocket(0, 'Rob'); const p = g.profile; p.dust = 5200; p.silk = 140; p.stats.nights = 4; p.codex.taught = true;
      Object.keys(ST.content.CHARTS).slice(0, 6).forEach(k => p.charts[k] = true); g.saved(); g.applySettings(); }""")
    pg.wait_for_timeout(300)


def to_flight(pg, row=0, god=True):
    pg.evaluate("""([row, god]) => { const g = ST.game; g.beginNight(); const s = g.sim; const id = ST.content.PANELS[0].patches[0]; s.setPatch(id);
      s.startOffered = true; s.row = row; g.fly(); if (god) s.player.invuln = 999; }""", [row, god])


# ---- the moments: each leaves the game showing it, ready for a screenshot ----
def m_title(pg):
    pg.evaluate("() => { ST.game.toTitle(); }"); pg.evaluate("() => { ST.game.slot = -1; ST.game.ui.title(); }"); pg.wait_for_timeout(1500)

def m_flight(pg):
    rich(pg); to_flight(pg); pg.wait_for_function('ST.game.sim.t >= 6.5', timeout=240000)   # game time, not wall time: software drawing is slower on bigger screens
    pg.evaluate("() => { const s = ST.game.sim; s.combo = 18; s.comboT = 2.5; s.player.invuln = 999; }"); pg.wait_for_timeout(1200)

def m_sampler(pg):
    rich(pg); to_flight(pg, row=3); pg.wait_for_function('ST.game.sim.t >= 5', timeout=240000)

def m_boss(pg):   # run in a reduced-motion page: the entrance film holds its key frame
    rich(pg); to_flight(pg, row=4); pg.wait_for_timeout(3500)

def m_hideout(pg):
    rich(pg); pg.evaluate("() => { const g = ST.game; g.ui.tab = 'spool'; g.ui.sel = {}; g.openHem(false); }"); pg.wait_for_timeout(1600)

def m_find(pg):
    rich(pg)
    pg.evaluate("""() => { const g = ST.game; g.beginNight(); const s = g.sim; s.d.perk.findPick = Math.max(3, s.d.perk.findPick | 0); s.openOffer('start'); g.state = 'finds'; g.nextState = 'route'; g.findNext = () => g.fly(); g.ui.shown = null; g.ui.finds(); }""")
    pg.wait_for_timeout(1800)

def m_victory(pg):
    rich(pg)
    pg.evaluate("""() => { const g = ST.game; g.beginNight(); g.sim.stitches = 1284500; g.sim.newBest = true; g.profile.stats.won_normal = 1;
      g.state = 'tally'; g.ui.shown = null; g.ui.tally({ last: true, keeper: true, stitches: 20000, dust: 60, silk: 25, bestCombo: 142, bonuses: [], charts: [], nightDust: 12340, nightSilk: 171, dustAll: 60, silkAll: 27, info: { panelName: 'Stage 8', label: 'Boss' } }, null); }""")
    pg.wait_for_timeout(400); pg.evaluate(SKIP_FILM); pg.wait_for_timeout(2400)

MOMENTS = {'title': m_title, 'flight': m_flight, 'boss': m_boss, 'hideout': m_hideout, 'find': m_find, 'sampler': m_sampler, 'victory': m_victory}


def save_jpeg(png_bytes, path, size):
    im = Image.open(io.BytesIO(png_bytes)).convert('RGB')
    if im.size != size: im = im.resize(size, Image.LANCZOS)
    im.save(path, 'JPEG', quality=90, optimize=True)


def run(sets, only=None):
    srv = serve(); bad = []
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(**CHROME)
            for name in sets:
                w, h, sc, moments = SETS[name]; d = os.path.join(OUT, name); os.makedirs(d, exist_ok=True)
                for n, mname in enumerate(moments, 1):
                    if only and mname not in only: continue
                    pg = boot(b, w, h, sc, reduced=(mname == 'boss'))
                    try:
                        MOMENTS[mname](pg)
                        path = os.path.join(d, f'{n:02d}-{mname}.jpg')
                        save_jpeg(pg.screenshot(), path, (round(w * sc), round(h * sc)))
                        print('wrote', os.path.relpath(path, ROOT), pg.errors[:2] or '')
                    except Exception as e:
                        bad.append(f'{name}/{mname}: {str(e)[:120]}'); print('FAIL', name, mname, str(e)[:120])
                    pg.context.close()
            b.close()
    finally:
        srv.terminate()
    if bad: print('FAILED:', *bad, sep='\n  '); sys.exit(1)


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if '--list' in sys.argv:
        for k, v in SETS.items(): print(k, f'{v[0]}x{v[1]} @{v[2]:.3f} -> {round(v[0] * v[2])}x{round(v[1] * v[2])}', v[3])
        sys.exit(0)
    only = [a[7:] for a in sys.argv if a.startswith('--only=')]
    run(args or list(SETS), only[0].split(',') if only else None)
