/* String Theory footage capture: the page side. Injected by tools/capture/capture.py after the game has booted.

   window.CAP drives the game by hand instead of letting main.js's requestAnimationFrame loop run:
     - CAP.init() turns the game's own loop off, stops the quality monitor from sliding the resolution, and replaces the sound player
       with a logger (every sound the game would play is written to CAP.log.sfx with its time);
     - CAP.frame() is one frame of main.js's loop with dt fixed at exactly 1/60 s: one sim step (when a flight is running and no film
       is playing), the game's own event pump, renderer.sync (which also drives the film clock by dt), the HUD refresh every sixth frame.
       Frame times therefore do not depend on how long drawing takes;
     - CSS animations and transitions (the HUD, the film's title cards) are paused and set to the virtual clock every frame, and the
       Playwright fake clock (advanced 1000/60 ms a frame by the Python side) carries every setTimeout, so banners and toasts live as
       long as they would at 60 fps;
     - the autopilot (CAP.pilot) is the repo's own bots: test/lib/bots.js for the bosses (loaded here with a require shim, as
       tools/bossbot.js loads them in node) and a dodging flight bot of the same family as test/lib/econ.js's, plus scripted inputs.
   Nothing here changes the game's files or the sim's rules. */
(function () {
  'use strict';
  const STEP = 1 / 60, MS = 1000 / 60;
  const CAP = window.CAP = { vt: 0, frameN: 0, simN: 0, rec: false, log: { events: [], sfx: [], films: [], notes: [] }, actions: [], opts: {}, mods: {} };
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const r2 = v => Math.round(v * 1000) / 1000;

  // ---------- node modules (test/lib/*.js, tools/bossbot.js) in the page ----------
  /* The test harness's own files, evaluated here with a small require: fs and path do nothing (core.js only reads them to load the game,
     which is already loaded). CAP.src holds the file texts, filled in by the Python side. */
  CAP.src = {};
  function req(name) {
    const base = String(name).split('/').pop().replace(/\.js$/, '');
    if (base === 'fs') return { existsSync: () => false, readFileSync: () => { throw new Error('no fs'); }, readdirSync: () => [] };
    if (base === 'path') return { resolve: (...a) => a.join('/'), join: (...a) => a.join('/'), dirname: p => p };
    if (CAP.mods[base]) return CAP.mods[base].exports;
    if (!(base in CAP.src)) throw new Error('capture: no source for module ' + name);
    const m = CAP.mods[base] = { exports: {} };
    new Function('require', 'module', 'exports', '__dirname', 'process', CAP.src[base])(req, m, m.exports, '/', { env: {}, argv: [], exitCode: 0 });
    return m.exports;
  }
  CAP.req = req;

  // ---------- init ----------
  const GAP = { graze: 90, xstitch: 280, deflect: 120, armour: 70, tcut: 180, hit: 40, dust: 35, kill: 30, ui_tap: 60, pin_stick: 80, petal_block: 90 };   // main.js's own throttle table
  CAP.init = function (o) {
    const g = CAP.g = ST.game, r = CAP.r = g.renderer; CAP.opts = o || {};
    g.loop = function () { /* the capture frame below replaces main.js's loop */ };
    r.monitor = function () { /* no sliding resolution */ }; r.res = 1; r.settleT = 1e9; r.resize();
    if (ST.Perf) { ST.Perf.busy = false; }
    g.profile.settings.showFps = false; g.profile.settings.autofire = true; g.ui.fps(null);
    const rr = r.render.bind(r); r.render = function () { if (window.__skipDraw) return; return rr(); };
    // sounds: logged instead of played
    const last = {};
    g.sfx = function (name, gain, rate) {
      const gap = GAP[name] || 25; if (CAP.vt - (last[name] === undefined ? -1e9 : last[name]) < gap) return null; last[name] = CAP.vt;
      if (CAP.rec) CAP.log.sfx.push({ t: r2(CAP.time()), name, gain: gain === undefined ? 1 : r2(gain), rate: rate === undefined ? 1 : r2(rate) });
      return { stop() {}, pause() {} };
    };
    g.buzz = function () {}; g.duck = function () {}; g.music = function () {}; g.mix = function () {};
    r.hook = { sfx: (n, gv, rt, alt) => { const k = ST.AUDIO.sfx[n] ? n : alt; if (k) g.sfx(k, gv, rt); }, buzz: () => {} };
    const st = document.createElement('style'); st.id = 'cap-style';
    st.textContent = 'body.cap-nohud #hudL,body.cap-nohud #side,body.cap-nohud #mtop,body.cap-nohud #bossbar,body.cap-nohud #banner,body.cap-nohud #coach,body.cap-nohud #toasts,body.cap-nohud #floaters,body.cap-nohud #flyers{visibility:hidden!important}' +
      '#wipe{display:none!important}*{caret-color:transparent!important}::-webkit-scrollbar{display:none}html{scrollbar-width:none}';
    document.head.appendChild(st);
    CAP.hud(o && o.hud !== undefined ? o.hud : true);
    return true;
  };
  CAP.hud = function (on) { document.body.classList.toggle('cap-nohud', !on); };
  CAP.time = () => CAP.frameN * STEP;

  // ---------- profiles ----------
  /* A profile through the harness's own builders (test/lib/core.js): spec { lead, second, levels, forks, tempers, perks, charts, dust, silk,
     needle, mode }. Defaults are the ship a player has late in the game: every weapon owned at its top level, tempers, perks and
     blueprints in hand. forks: 'first' takes each weapon's first option (what fullProfile does); an object sets { weaponId: { a, b } }. */
  CAP.profile = function (spec) {
    spec = spec || {}; const K = req('core'), C = ST.content;
    const lead = spec.lead || 'running', second = spec.second === undefined ? 'backstitch' : spec.second;
    const levels = {}; const all = Object.keys(C.THREADS);
    const own = spec.owned || (spec.levels === 'max' || !spec.levels ? all : Object.keys(spec.levels));
    for (const id of own) levels[id] = (spec.levels && spec.levels !== 'max' && spec.levels[id]) || C.THREADS[id].lv.length;
    const forks = {};
    for (const id of own) { const slots = K.forkSlots(id); if (slots.length) { forks[id] = {}; for (const s of slots) forks[id][s.key] = s.opts[0]; } }
    if (spec.forks && spec.forks !== 'first') for (const id in spec.forks) forks[id] = Object.assign(forks[id] || {}, spec.forks[id]);
    const p = K.makeProfile({ lead, second, levels, forks, tempers: spec.tempers === false ? undefined : 'max', perks: spec.perks !== false, charts: spec.charts !== false, dust: spec.dust, silk: spec.silk, needle: spec.needle, mode: spec.mode });
    p.settings.autofire = true; p.codex.taught = true; p.stats.nights = Math.max(4, p.stats.nights || 0);
    return p;
  };
  /* Opens save pocket 0 on the game with this profile's content (so the hideout, the route and the HUD all read it). */
  CAP.install = function (spec) {
    const g = CAP.g, p = CAP.profile(spec); g.openPocket(0, 'Rob');
    const keep = g.profile.settings; for (const k of Object.keys(p)) g.profile[k] = p[k];
    g.profile.settings = Object.assign({}, p.settings, { sound: false }); g.profile.codex = Object.assign(g.profile.codex || {}, { taught: true, cine: {} });
    g.applySettings && g.applySettings(); g.tutor = null; if (g.ui.coach) g.ui.coach(null);
    return g.profile;
  };

  // ---------- start states ----------
  const holdFrame = (n, draw) => { for (let i = 0; i < n; i++) CAP.frame({ lead: true }); };
  /* A stage, started the way main.js starts one (g.fly()), with the game's own entrance film unless skipFilm. */
  CAP.stage = function (s) {
    const g = CAP.g, r = CAP.r, C = ST.content;
    CAP.install(s.profile); if (s.codexCine) g.profile.codex.cine = Object.assign({}, s.codexCine);
    g.sim = new ST.Sim(g.profile, s.seed || 5); g.profile.run = null; g.midNight = false; r.clear(); g.state = 'route'; g.ui.hudVisible(false);
    const sim = g.sim; sim.panel = s.panel || 0; sim.row = s.row === undefined ? 0 : s.row;
    if (s.patch) sim.setPatch(s.patch);
    sim.startOffered = true;
    if (s.sim) for (const k in s.sim) sim[k] = s.sim[k];
    if (s.player) for (const k in s.player) sim.player[k] = s.player[k];
    g.ui.hide(); g.fly();   // the stage event is pumped inside fly(): a boss's entrance film starts here
    CAP.lastSpecial = -9; CAP.lastDash = -9; CAP.bombAt = -9;
    return { panel: sim.panel, row: sim.row, boss: sim.boss ? sim.boss.id : null, film: !!(r.cine && r.cine.active) };
  };
  CAP.title = function () {
    const g = CAP.g, r = CAP.r; try { if (ST.Cine.active()) ST.Cine.skip(); } catch (e) { /* none playing */ }
    g.toTitle(); g.slot = -1; g.ui.titleFilmed = true; g.ui.title();
    try { localStorage.removeItem('st.titleSeen'); } catch (e) { /* none */ }
    return ST.Cine.play('title', { short: false });
  };
  CAP.hideout = function (s) {
    const g = CAP.g; CAP.install(s.profile); g.ui.tab = s.tab || 'spool'; g.ui.sel = {}; g.openHem(false); return true;
  };
  CAP.find = function (s) {
    const g = CAP.g; CAP.install(s.profile); g.beginNight(); const sim = g.sim; sim.d.perk.findPick = Math.max(3, sim.d.perk.findPick | 0); sim.openOffer('start');
    g.state = 'finds'; g.nextState = 'route'; g.findNext = () => g.fly(); g.ui.shown = null; g.ui.finds(); return !!sim.offer;
  };
  CAP.victory = function (s) {
    const g = CAP.g; CAP.install(s.profile); g.beginNight(); g.sim.stitches = 1284500; g.sim.newBest = true; g.profile.stats.won_normal = 1;
    g.state = 'tally'; g.ui.shown = null;
    g.ui.tally({ last: true, keeper: true, stitches: 20000, dust: 60, silk: 25, bestCombo: 142, bonuses: [], charts: [], nightDust: 12340, nightSilk: 171, dustAll: 60, silkAll: 27, info: { panelName: 'Stage 8', label: 'Boss' } }, null);
    return true;
  };

  // ---------- waiting for a moment (lead-in frames, not recorded, not drawn) ----------
  CAP.until = function (cond) {
    const g = CAP.g, sim = g.sim, r = CAP.r; if (!sim) return false;
    switch (cond.what) {
      case 'simT': return sim.t >= cond.v;
      case 'phase': return sim.phase === cond.v;
      case 'boss-live': return !!(sim.boss && sim.phase === 'play' && !(sim.boss.enter > 0) && !(r.cine && r.cine.active));
      case 'film-over': return !(r.cine && r.cine.active);
      case 'dive': return sim.enemies.filter(e => e.state === 'dive').length >= (cond.v || 1);
      case 'formed': return sim.phase === 'play' && sim.enemies.length > 0 && sim.enemies.every(e => e.state !== 'enter');
      case 'entering': return sim.enemies.filter(e => e.state === 'enter' && e.t > 0).length >= (cond.v || 3);
      case 'captive': { const c = sim.enemies.find(e => e.captive); return !!c && c.state !== 'enter' && c.t > 0; }
      case 'elite': { const c = sim.enemies.find(e => e.elite); return !!c && c.state !== 'enter'; }
      case 'trace': return sim.enemies.filter(e => e.state === 'trace').length >= (cond.v || 4);
      case 'stun': return !!(sim.boss && sim.boss.stun > 0);
      case 'sp': return sim.player.sp >= 1;
      case 'hitbuf': return sim.hitBuf > 0;
      case 'eval': return !!new Function('sim', 'g', 'r', 'return (' + cond.v + ')')(sim, g, r);
    }
    throw new Error('unknown until ' + cond.what);
  };
  /* Lead-in frames (not drawn, not logged): the Python side calls this for three frames at a time and moves the fake clock 50 ms between
     calls, so timers (banners, toasts) run through the lead-in exactly as in play. Returns { ok, n }: ok once the condition holds. */
  CAP.leadStep = function (cond, skipFilm, k) {
    CAP.rec = false; window.__skipDraw = true; let n = 0;
    for (; n < k; n++) {
      if (cond && CAP.until(cond)) return { ok: true, n };
      if (skipFilm && CAP.r.cine && CAP.r.cine.active) { CAP.r.cine.skip(); CAP.g.hush(); }
      CAP.frame({ lead: true });
    }
    return { ok: !!(cond && CAP.until(cond)), n };
  };
  CAP.begin = function (draw) { window.__skipDraw = !draw ? true : false; };

  // ---------- one frame ----------
  const SKIP_LOG = { fire: 1, hit: 1 };
  const compact = e => { const o = {}; for (const k in e) { const v = e[k]; if (typeof v === 'number') o[k] = r2(v); else if (typeof v === 'string' || typeof v === 'boolean') o[k] = v; } return o; };
  CAP.frame = function (ctl) {
    ctl = ctl || {};
    const g = CAP.g, r = CAP.r, events = g.evbuf; events.length = 0;
    const filming = !!(r.cine && r.cine.active); let stepped = 0, st = null;
    if (g.state === 'flight' || (g.state === 'tally' && g.sim)) {
      if (g.state === 'flight' && !filming) {
        const sim = g.sim, inp = CAP.pilot(sim);
        sim.update(STEP, inp); CAP.simN++; stepped = 1;
        if (CAP.finishing && sim.boss && sim.phase === 'play') { const b = sim.boss; b.hidden = false; if (b.hp > 1) b.hp = 1; sim.damageBoss(50, b.x, true); }   // the last hit through the sim's own damage call (as test/effects.py)
        for (const e of sim.events) events.push(e);
        if (CAP.rec) for (const e of sim.events) { if (SKIP_LOG[e.t]) continue; const o = compact(e); o.t_sec = r2(CAP.time()); o.sim = r2(sim.t); CAP.log.events.push(o); }
        if (sim.phase === 'done') g.acc = 0;
      }
      g.pump(events);
      r.sync(g.sim, STEP, events);
      if (g.sheet) g.sheetTick(STEP);
      if (++g.hudN >= 6 || g.hudNow) { g.hudN = 0; g.hudNow = false; g.ui.hud(g.sim); }
    } else {
      if (g.sheet) { g.sheet = null; document.body.classList.remove('celebrating'); }
      CAP.uiActions();
      r.idle(STEP);
    }
    g.drawDt = 0;
    if (CAP.rec && r.cine) { const a = !!r.cine.active; if (a && !CAP.filmOn) CAP.log.films.push({ id: r.cine.id, kind: r.cine.kind, start: r2(CAP.time()), len: r2(r.cine.len || 0) }); if (!a && CAP.filmOn) { const f = CAP.log.films[CAP.log.films.length - 1]; if (f && f.end === undefined) f.end = r2(CAP.time()); } CAP.filmOn = a; }
    CAP.vt += MS; CAP.anim();
    if (CAP.rec) CAP.frameN++;
    const sim = g.sim, c = r.cine;
    return { frame: CAP.frameN, simN: CAP.simN, stepped, simT: sim ? sim.t : -1, state: g.state, filming: !!(c && c.active), film: c && c.active ? { id: c.id, kind: c.kind, ft: c.ft } : null, shown: g.ui.shown };
  };

  /* CSS animations and transitions run on the virtual clock: paused, then set to (virtual now - first seen) every frame. */
  CAP.anim = function () {
    const list = document.getAnimations(); const vt = CAP.vt;
    for (const a of list) {
      if (a.__c === undefined) { a.__c = vt - (a.currentTime || 0); a.pause(); }
      const t = vt - a.__c; let end = Infinity; try { end = a.effect.getComputedTiming().endTime; } catch (e) { /* no effect */ }
      if (t >= end) { try { a.finish(); } catch (e) { a.cancel(); } } else a.currentTime = t;
    }
  };

  // ---------- the autopilot ----------
  CAP.setPilot = function (o) {
    CAP.po = Object.assign({ god: true, special: 'auto', bomb: 'never', saveBomb: false, breaker: false, dash: true, bossbot: true, y: 'low', aim: 'auto', fire: true }, o || {});
    CAP.actions = (CAP.po.actions || []).slice().sort((a, b) => a.t - b.t); CAP.ai = 0; CAP.finishing = false; CAP.focusUntil = -1; CAP.boss = null; CAP.strat = null; CAP.prevBoss = null;
  };
  CAP.setPilot({});
  const bots = () => CAP.mods.bots ? CAP.mods.bots.exports : req('bots');
  /* Scripted inputs fire in the capture frame their time falls in: { t, do: 'bomb' | 'special' | 'dash', dir } for the ship,
     { t, eval } to run code, { t, ui: [act, arg] } to press a hideout button, { t, click: selector } to click a button. */
  function scripted(sim, inp) {
    const t = CAP.time();
    while (CAP.ai < CAP.actions.length && CAP.actions[CAP.ai].t <= t + 1e-9) {
      const a = CAP.actions[CAP.ai++]; CAP.log.notes.push({ t: r2(t), action: a.do || (a.eval ? 'eval' : a.ui ? 'ui' : 'click'), arg: a.dir || a.ui || a.click || null });
      if (a.do === 'bomb') inp.bomb = true; else if (a.do === 'special') inp.special = true;
      else if (a.do === 'dash') inp.dash = a.dir || (sim.player.x > 0 ? -1 : 1);
      else if (a.do === 'finish') CAP.finishing = true;
      else if (a.do === 'focus') CAP.focusUntil = t + (a.secs || 1);
      else if (a.do === 'hud') CAP.hud(!!a.on);
      else if (a.eval) { try { new Function('sim', 'g', 'r', 'CAP', a.eval)(sim, CAP.g, CAP.r, CAP); } catch (e) { CAP.log.notes.push({ t: r2(t), error: String(e) }); } }
    }
    if (CAP.focusUntil > t) inp.focus = true;
  }
  /* Scripted actions that are not about the ship (clicks on a hideout page) run from CAP.ui(), called each frame outside flight. */
  CAP.uiActions = function () {
    const t = CAP.time(); const g = CAP.g;
    while (CAP.ai < CAP.actions.length && CAP.actions[CAP.ai].t <= t + 1e-9) {
      const a = CAP.actions[CAP.ai++]; CAP.log.notes.push({ t: r2(t), action: a.ui ? 'ui' : a.click ? 'click' : a.eval ? 'eval' : a.do, arg: a.ui || a.click || null });
      try {
        if (a.ui) g.ui.act(a.ui[0], a.ui[1]);
        else if (a.click) { const el = document.querySelector(a.click); if (el) el.click(); else CAP.log.notes.push({ t: r2(t), error: 'no element ' + a.click }); }
        else if (a.do === 'hud') CAP.hud(!!a.on);
        else if (a.eval) new Function('g', 'r', 'CAP', a.eval)(g, CAP.r, CAP);
      } catch (e) { CAP.log.notes.push({ t: r2(t), error: String(e) }); }
    }
  };

  const PY = () => ST.content.TUNING.playerY;
  /* The general flight bot: picks the safest reachable x (bullets, divers, hazards predicted a few tenths of a second ahead), leans toward
     what is worth shooting (a captive spinner, an elite, the lowest moth), dashes through a hit that cannot be stepped around. */
  function flightBot(sim) {
    const pl = sim.player, po = CAP.po, T = ST.content.TUNING, py = pl.y, HW = 6.4;
    // where we would like to be
    let want = 0, tgt = null;
    const alive = sim.enemies.filter(e => e.y < 15 && !(e.state === 'enter' && e.t < 0));
    const cap = alive.find(e => e.captive), eli = alive.find(e => e.elite);
    if (po.aim === 'center') want = 0;
    else if (cap && cap.state !== 'enter') tgt = cap; else if (eli && eli.state !== 'enter') tgt = eli;
    else { let best = 1e9; for (const e of alive) { const d = Math.abs(e.x - pl.x) * 0.6 + Math.max(0, 14 - e.y) * 0.25; if (d < best) { best = d; tgt = e; } } }
    if (tgt) want = tgt.x;
    // threats: [x, y, vx, vy, radius]
    const th = [];
    for (const s of sim.eshots) th.push([s.x, s.y, s.vx || 0, s.vy || 0, 0.55]);
    for (const e of alive) if (e.y < 6 && (e.state === 'dive' || e.state === 'strike' || e.state === 'return')) th.push([e.x, e.y, e.vx || 0, e.vy !== undefined ? e.vy : -3.5, 1.0]);
    const cost = x => {
      let c = 0;
      for (let k = 0; k <= 6; k++) {
        const tau = k * 0.1, w = 1 - tau / 0.8;
        for (const q of th) { const qx = q[0] + q[2] * tau, qy = q[1] + q[3] * tau; if (Math.abs(qx - x) < q[4] + 0.45 && Math.abs(qy - py) < q[4] + 0.75) c += 10 * w; else if (Math.abs(qx - x) < q[4] + 1.1 && Math.abs(qy - py) < q[4] + 1.6) c += 1.5 * w; }
      }
      for (const h of sim.hazards || []) if (Math.abs(x - h.x) < h.w / 2 + 0.7) c += 12;
      const net = (sim.nets || []).find(n => n.y < 7); if (net && Math.abs(x - net.gapX) > 1.2) c += 6;
      return c;
    };
    if (po.seek === 'bullets') {   // the last-second save: fly into the nearest bullet instead of away from it
      let q = null, qd = 1e9; for (const s of sim.eshots) if (s.y > py && s.y < py + 9) { const d = s.y - py + Math.abs(s.x - pl.x) * 0.5; if (d < qd) { qd = d; q = s; } }
      if (q) return { targetX: clamp(q.x, -HW, HW), targetY: py, fire: po.fire, dash: 0, special: false, focus: false, notion: -1 };
    }
    let bx = pl.x, bc = 1e9; const here = cost(pl.x);
    for (let x = clamp(pl.x - 4, -HW, HW); x <= clamp(pl.x + 4, -HW, HW) + 1e-6; x += 0.25) { const c = cost(x) + 0.18 * Math.abs(x - want) + 0.05 * Math.abs(x - pl.x); if (c < bc) { bc = c; bx = x; } }
    let dash = 0;
    if (po.dash && here >= 10 && bc < here - 6 && pl.dashN > 0 && CAP.time() - CAP.lastDash > 1.2 && Math.abs(bx - pl.x) > 1.6) { dash = bx > pl.x ? 1 : -1; CAP.lastDash = CAP.time(); }
    let ty = py; if (po.y === 'sway') ty = T.playerY + 0.5 * T.roam * (0.5 + 0.5 * Math.sin(CAP.time() * 0.7));
    return { targetX: clamp(bx, -HW, HW), targetY: ty, fire: po.fire, dash, special: false, focus: false, notion: -1 };
  }

  CAP.flightBot = flightBot;
  CAP.pilot = function (sim) {
    const po = CAP.po, pl = sim.player, t = CAP.time();
    let inp = null;
    // bosses: the harness's own "proper" bot for that boss (bots.js), the flight bot while it is not on yet
    if (sim.boss && po.bossbot && sim.phase === 'play') {
      if (CAP.boss !== sim.boss.id) { CAP.boss = sim.boss.id; try { CAP.strat = bots().strategy(sim.boss.id, 'proper'); } catch (e) { CAP.strat = null; CAP.log.notes.push({ error: 'bossbot ' + e }); } CAP.sf = 0; }
      if (CAP.strat) { try { inp = CAP.strat(sim, CAP.sf++); } catch (e) { inp = null; } }
    }
    if (!inp) inp = flightBot(sim);
    inp = Object.assign({ targetX: pl.x, targetY: pl.y, fire: po.fire, dash: 0, special: false, focus: false, notion: -1, bomb: false }, inp);
    if (po.fire === false) inp.fire = false;
    // the ship stays alive: shield and spares topped up, never the blinking invulnerability
    if (po.god) { pl.ply = sim.d.ply; if (sim.spares < 2) sim.spares = 2; }
    // specials on cue: a full bar with a crowd or a boss to hit, not twice in a row
    if (po.special === 'auto' && pl.sp >= 1 && sim.phase === 'play' && t - CAP.lastSpecial > 3 && (sim.enemies.length >= 6 || (sim.boss && !(sim.boss.enter > 0)))) { inp.special = true; CAP.lastSpecial = t; }
    // a bomb inside the last-second window cancels the hit (src/sim.js HIT_BUFFER)
    if (po.saveBomb && sim.hitBuf > 0 && pl.bombs > 0) inp.bomb = true;
    // break the boss: special then bomb to fill the fray meter, then everything goes into the open boss
    if (po.breaker && sim.boss && sim.phase === 'play' && !(sim.boss.enter > 0) && !(sim.boss.stun > 0)) {
      const b = sim.boss;
      if (pl.sp >= 1 && t - CAP.lastSpecial > 1.2) { inp.special = true; CAP.lastSpecial = t; }
      else if (pl.bombs > 0 && (b.fray || 0) >= (po.breakAt || 0.45) && t - CAP.bombAt > 1) { inp.bomb = true; CAP.bombAt = t; }
    }
    scripted(sim, inp);
    return inp;
  };
})();
