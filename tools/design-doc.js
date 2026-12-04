/* Writes DESIGN.md from src/content.js so the design tables never drift from the game.
   Run: node tools/design-doc.js */
const fs = require('fs'), path = require('path');
require(path.join(__dirname, '..', 'src', 'content.js'));
require(path.join(__dirname, '..', 'src', 'save.js'));   // for ST.exchangeQuote
const C = globalThis.ST.content, R = ['', 'I', 'II', 'III', 'IV'];
const cell = x => String(x === undefined || x === null ? '' : x).replace(/\|/g, '\\|').replace(/\n/g, ' ');   // a pipe inside a cell must never start a new column
const t = (head, rows) => {
  rows.forEach((r, i) => { if (r.length !== head.length) throw new Error('table row ' + i + ' has ' + r.length + ' cells under ' + head.length + ' headings: ' + r[0]); });
  return '| ' + head.join(' | ') + ' |\n|' + head.map(() => '---').join('|') + '|\n' + rows.map(r => '| ' + r.map(cell).join(' | ') + ' |').join('\n') + '\n';
};
const roman = n => { const m = [[50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let o = ''; for (const [v, c] of m) while (n >= v) { o += c; n -= v; } return o; };
const num = n => Math.round(n).toLocaleString('en-US');
const pct = f => Math.round(f * 1000) / 10 + '%';
const SRC = fs.readFileSync(path.join(__dirname, '..', 'src', 'sim.js'), 'utf8');
const simConst = name => { const m = SRC.match(new RegExp('\\b' + name + '\\s*=\\s*([0-9.]+)')); if (!m) throw new Error('constant ' + name + ' not found in src/sim.js'); return +m[1]; };
const price = x => x.price ? num(x.price) + ' coins' : x.silk ? x.silk + ' gems' : 'Starter';
const nameOf = (key, tables) => { for (const T of tables) if (T[key]) return T[key].name; return key; };
const chart = id => id ? C.CHARTS[id].name : 'none';
const patchNames = p => p.patches.map(id => C.PATCHES[id].name).join(' or ');

// ---- weapons: one overview table, then every level, fork, mastery and pairing ----
const gemWeapons = Object.values(C.THREADS).filter(x => !x.price && x.silk).map(x => x.name);
const levelCost = i => { const d = C.WEIGHT_COST[i] || 0, g = C.WEIGHT_SILK[i] || 0; return [d ? num(d) + ' coins' : '', g ? g + ' gems' : ''].filter(Boolean).join(' + ') || 'free'; };
const forkCost = i => { const c = C.FORK_COST[i] || C.FORK_COST[C.FORK_COST.length - 1]; return c.silk ? c.silk + ' gems' : num(c.dust) + ' coins'; };
const weaponOverview = t(['Weapon', 'Job', 'Price', 'Needs blueprint', 'Pairs with', 'Mastery (top level)'], Object.values(C.THREADS).map(x => [x.name, x.job, price(x), chart(x.chart), x.pair ? `${C.THREADS[x.pair.with].name}: **${x.pair.name}**. ${x.pair.desc}` : 'none', x.mastery ? `**${x.mastery.name}**: ${x.mastery.desc}` : 'none']));
const weaponDetail = Object.values(C.THREADS).map(x => {
  const lv = x.weights.map((w, i) => [roman(i + 1), i === 0 ? price(x) : levelCost(i), w]);
  const forks = (x.forks || []).map((f, i) => `- **Fork at level ${roman(f.at)}** (${forkCost(i)}), pick one: ` + f.opts.map(o => `**${o.name}**: ${o.desc}`).join(' Or ')).join('\n');
  return `### ${x.name}\n${x.desc} Job: ${x.job}.\n\n` + t(['Level', 'Price', 'What it does'], lv) + (forks ? '\n' + forks + '\n' : '');
}).join('\n');

// ---- upgrades: the curves, with sample levels ----
const SAMPLE = [1, 3, 5, 10, 15, 20, 30];
const gainText = (id, g) => id === 'ply' ? '+' + (Math.round(g * 100) / 100) + ' shield' : id === 'pace' ? '+' + (Math.round(g * 100) / 100) + ' speed' : '+' + pct(g);
const curveText = id => {
  const T = C.TEMPERS[id]; let from = 1; const parts = [];
  for (const [n, g] of T.curve) {
    const to = n === Infinity ? null : from + n - 1;
    parts.push((to ? (from === to ? roman(from) : roman(from) + ' to ' + roman(to)) : 'after ' + roman(from - 1)) + ': ' + gainText(id, g) + ' each' + (!to && T.decay ? ', 15% smaller than the one before' : ''));
    if (!to) break; from = to + 1;
  }
  return parts.join('; ') + (T.cap !== undefined ? '; ceiling ' + gainText(id, T.cap) : '');
};
const upgradeCurves = t(['Upgrade', 'Effect', 'Gain per level'], Object.entries(C.TEMPERS).map(([id, x]) => [x.name, x.desc + (x.chartAt ? ` (level ${roman(x.chartAt)} needs the Level IV blueprint)` : ''), curveText(id)]));
const upgradeCost = t(['Level', 'Price of this level', 'Total from zero'].concat(Object.values(C.TEMPERS).map(x => x.name + ' gain')),
  SAMPLE.map(l => { let tot = 0; for (let k = 0; k < l; k++) tot += C.temperCost(k); return [roman(l), num(C.temperCost(l - 1)), num(tot)].concat(Object.keys(C.TEMPERS).map(id => gainText(id, id === 'ply' ? Math.floor(C.temperGain(id, l) + 1e-9) : C.temperGain(id, l)))); }));
const upgradeMarks = t(['Upgrade', 'Every fifth level from X adds'], Object.entries(C.TEMPERS).map(([id, x]) => [x.name, Object.entries(x.marks).map(([at, m]) => `${roman(+at)}: ${m.name} (${m.desc})`).join('; ')]));

// ---- finds, heirlooms, keepsakes ----
const FF = C.FIND_FAMILIES, FD = C.FIND_DROPS;
const findFamilies = t(['Family', 'Finds', `With ${FF.guard.at[0]} owned`, `With ${FF.guard.at[1]} owned`], Object.entries(FF).map(([id, f]) => [f.name, Object.values(C.FINDS).filter(x => x.fam === id).length, f.note[0], f.note[1]]));
const findTable = t(['Find', 'Family', 'Rarity', 'Effect'], Object.values(C.FINDS).sort((a, b) => Object.keys(FF).indexOf(a.fam) - Object.keys(FF).indexOf(b.fam) || Object.keys(C.FIND_RARITY).indexOf(a.rar) - Object.keys(C.FIND_RARITY).indexOf(b.rar)).map(f => [f.name, FF[f.fam].name, C.FIND_RARITY[f.rar].name, f.desc]));
const forWho = h => h.for ? Object.entries(h.for).map(([k, ids]) => ids.map(id => (k === 'thread' ? C.THREADS : C.NEEDLES)[id].name).join(', ')).join(', ') : 'any';
const heirloomShop = t(['Heirloom', 'Price', 'For', 'Effect'], Object.values(C.HEIRLOOMS).filter(h => !h.keepsake).map(h => [h.name, h.price.silk ? h.price.silk + ' gems' : num(h.price.dust) + ' coins', forWho(h), h.desc]));
const keepsakeTable = t(['Keepsake', 'Dropped by', 'Effect'], Object.values(C.HEIRLOOMS).filter(h => h.keepsake).map(h => [h.name, C.KEEPERS[h.keepsake].name, h.desc]));

// ---- exchange, fray, bomb, wave parts ----
const E = C.EXCH, F = C.FRAY;
const exchangeText = `- Buying gems costs coins. The first gem costs ${E.buyBase} coins; each gem bought raises the price ${pct(E.buyStep)} for the next.
- Selling gems pays coins. The first gem pays ${E.sellBase} coins; each gem sold lowers the next payout ${pct(E.sellStep)}.
- Both prices recover by ${E.recoverPerMin} gem per minute of play and reset fully on a new calendar day.
- One trade moves at most ${E.maxTrade} gems.`;
const exSample = t(['Gems', 'Buy (coins)', 'Sell (coins)'], [1, 10, 25, 50, 100].map(n => { const b = ST.exchangeQuote({ dust: 1e12, silk: 1e9 }, 'buy', n, 0), s = ST.exchangeQuote({ dust: 0, silk: 1e9 }, 'sell', n, 0); return [n, num(b.dust), num(s.dust)]; }));
const frayRows = t(['Step', 'Enemy health', 'Speed', 'Fire rate', 'Coins and gems', 'New at this step'], Array.from({ length: F.max + 1 }, (_, s) => s).filter(s => s === 0 || s === F.max || F.twists.some(x => x.from === s) || s % 5 === 0).map(s => { const m = C.frayMode('normal', s); return [s, '+' + pct(m.hp - 1), '+' + pct(m.speed - 1), '+' + pct(m.fire - 1), '+' + pct(F.pay * s), F.twists.filter(x => x.from === s).map(x => `**${x.name}**: ${x.desc}`).join(' ') || '']; }));
const bombKeys = ['bomb', 'bombMax', 'bombPerStage', 'bombRefund'];
const bombFx = o => o.fx && bombKeys.some(k => k in o.fx);
const bombPerks = Object.values(C.PATTERN.nodes).filter(n => /bomb/i.test(n.name) || /bomb/i.test(n.desc)).map(n => `${n.name} (${n.cost} gems): ${n.desc}`);
const bombItems = Object.values(C.FINDS).concat(Object.values(C.HEIRLOOMS)).filter(bombFx).map(o => `${o.name}${o.keepsake ? ' (keepsake)' : o.fam ? ' (find)' : ' (heirloom)'}: ${o.desc}`);
const bombText = `You carry a stock of bombs: one to start, up to 3, and one more at the start of every stage. A bomb is edge-triggered (B or V on a keyboard, the Bomb button on a phone). It does five things at once:
- clears every enemy shot, net and hazard on screen (not burning patches) and gives ${simConst('BOMB_PAY') ? 'a short' : 'a'} 1.5 s of invincibility;
- hits every enemy for 3 x (1 + ${pct(C.TUNING.stageHp)} per stage) damage, ignoring the bonus wave figure;
- hits a boss for ${pct(simConst('BOMB_BOSS'))} of its health and fills its fray meter by 50%;
- last-second save: a bomb pressed within ${simConst('HIT_BUFFER')} s of a hit cancels that hit;
- the Bomb power-up adds one to the stock (coins instead when the stock is full), and its upgraded form, **${C.CHARMS.bomb.up.name}**, hits twice as hard, does ${pct(simConst('BOMB_BOSS_UP'))} to a boss, fills the fray 70% and turns every cleared shot into a coin.

Things that change bombs:
${bombPerks.map(x => '- Perk: ' + x).join('\n')}
${bombItems.map(x => '- ' + x).join('\n')}`;
const waveForms = t(['Formation', 'Kind'], Object.values(C.FORM).map(f => [f.name, f.gentle ? 'gentle' : 'demanding']));
const waveEntries = t(['Entry', 'Kind', 'Seconds on the path'], Object.values(C.ENTRIES).map(f => [f.name, f.gentle ? 'gentle' : 'demanding', f.dur]));
const waveDives = t(['Dive group', 'Weight'], Object.entries(C.DIVES.cost).map(([k, v]) => [k, 'x' + v]));
const waveTwists = t(['Twist', 'From stage', 'Never with', 'What the player is told'], Object.values(C.TWISTS).map(x => [x.name, x.from, (x.not || []).map(id => C.TWISTS[id].name).join(', ') || '', x.hint]));
const wavePreviews = t(['Boss preview', 'Shown before'], Object.values(C.PREVIEWS).map(x => [x.name, x.hint]));
const sampler = C.SAMPLER;
const waveBonus = t(['Bonus kind', 'Rule'], Object.entries(sampler.kinds).map(([k, v]) => [k, v.hint])) + `\nFigures: ${Object.values(sampler.figureName).join(', ')}.\n`;
let md = `# String Theory: design tables

Generated from \`src/content.js\` by \`tools/design-doc.js\`. Edit the content file, not this one.

## A run
A run is ${C.PANELS.length} stages. Every stage is three waves, a bonus wave, then a boss. After each stage you visit the hideout, then pick a route to the next stage.

${t(['Stage', 'Route choices', 'Wave 1', 'Wave 2', 'Wave 3', 'Boss'], C.PANELS.map(p => [p.name, patchNames(p)].concat(p.rows.map(r => `${r.spinners} Spinners, ${r.mids * 2} mid-row, ${r.nibs * 2} Nibblers` + (r.lappetEvery ? ', Lappets' : '') + (r.wickEvery ? ', Wicks' : '') + (r.hawks ? `, ${r.hawks} Hawks` : '') + (r.loopers ? `, ${r.loopers} Loopers` : '') + (r.weevilEvery ? ', Weevils' : '') + (r.flyEvery ? ', Fireflies' : '') + (r.wormEvery ? ', Silkworms' : '')), [C.KEEPERS[p.keeper].name])))}
## Routes
${t(['Route', 'Bonus'], Object.values(C.PATCHES).map(p => [p.name, p.mark || 'none']))}
## Bonus wave
${C.SAMPLER.count} moths fly a set pattern and never shoot. Each is worth ${C.SAMPLER.pts} points. Destroying all ${C.SAMPLER.count} pays +${C.SAMPLER.perfectPts} points and ${C.SAMPLER.perfectSilk} gems (double on Old Darn).

## Money
- **Coins**: dropped by destroyed enemies, multiplied by your combo. Buy weapons, weapon levels, forks, upgrades, items and most heirlooms. Kept after game over.
- **Gems**: from Spinners (1), bosses (${Object.values(C.KEEPERS).map(k => k.silk).join(', ')}), every stage cleared (${C.TUNING.panelSilk}) and perfect bonus waves. Buy ships, perks, power-up upgrades, the weapons ${gemWeapons.join(', ')}, the top weapon levels, one fork per weapon and the weapon and ship heirlooms. Gems and coins also trade at the Exchange (below).
- **Combo**: every ${C.TUNING.comboStep} kills without a ${C.TUNING.comboWindow}s gap adds x0.5, up to x${C.TUNING.comboMax}. Score takes the full multiplier, coins a quarter of the bonus. Taking a hit resets it.
- **Bonuses**: no-damage wave ${C.TUNING.cleanRowDust} coins x stage number, doubled on a boss; best combo of 12 or more pays the combo count in coins.

## Difficulty
Enemy health rises ${Math.round(C.TUNING.stageHp * 100)}% per stage, speed ${Math.round(C.TUNING.stageSpeed * 100)}%, shot speed ${Math.round(C.TUNING.stageShot * 100)}%.

${t(['Mode', 'Enemy health', 'Speed', 'Fire rate', 'Score and rewards', 'Unlocks after'], Object.values(C.MODES).map(m => [m.name, 'x' + m.hp, 'x' + m.speed, 'x' + m.fire, 'x' + m.pay, m.need ? 'finishing a ' + C.MODES[m.need].name + ' run' : 'start']))}
## Enemies
${t(['Enemy', 'Hits', 'Score (in formation / diving)', 'Coins', 'Behaviour'], Object.values(C.MOTHS).map(m => [m.name, m.cased ? '2: armour, then body' : m.splits ? '1, then splits' : m.hp >= 2 ? '2' : '1', m.pts + ' / ' + m.ptsDive + (m.ptsEscort ? ' / ' + m.ptsEscort + ' escorted' : ''), m.dust + (m.silk ? ' + ' + m.silk + ' gem' : ''), m.note]))}
## Bosses
${t(['Boss', 'Health', 'Score', 'Gems', 'Phases', 'Weak spot', 'Blueprints dropped', 'Keepsake'], Object.values(C.KEEPERS).map(k => [k.name + (k.standIn ? ' (stand-in, not in the art bible)' : k.added ? ' (new, not in the art bible)' : ''), k.hp, k.pts, '+' + k.silk, k.phases.map((p, i) => (i + 1) + '. ' + p).join('<br>'), k.softName, k.charts.map(chart).join(', '), Object.values(C.HEIRLOOMS).filter(h => h.keepsake && C.KEEPERS[h.keepsake] === k).map(h => h.name).join('')]))}
Hits on the weak spot do double damage; anywhere else 0.6. The Unraveller only takes full damage while its mouth is open.

## Weapons (kept forever)
${gemWeapons.length} of the ${Object.keys(C.THREADS).length} weapons are bought with gems; the rest with coins. Every weapon has ${C.THREADS.running.weights.length} levels: level up with coins (the top levels also cost gems), choose a fork at levels IV and VII, and reach a mastery at the top. A pairing is active when the lead weapon is mastered (level X) and its named partner is on the bobbin; both weapons then get the matched bonus.

${weaponOverview}
${weaponDetail}
## Ships (gems, kept forever)
${t(['Ship', 'Price', 'Shield', 'Speed', 'Fire rate', 'Damage', 'Trait', 'Special', 'Needs blueprint'], Object.values(C.NEEDLES).map(n => [n.name, n.price || 'Starter', n.ply, n.pace, n.eye, n.point, `**${n.trait}**: ${n.traitDesc}`, `**${n.special}**: ${n.specialDesc}`, chart(n.chart)]))}
## Upgrades (coins, permanent, apply to every ship)
Upgrades have no cap. Level I costs ${C.temperCost(0)} coins; the first five levels follow a fixed ladder (${C.TEMPER_COST.join(', ')}), then each level costs 1.22 times the one before. Every upgrade uses the same price ladder; what a level adds tapers, so late levels are a long-term sink, not a power spike.

${upgradeCurves}
Price of each level, total from zero, and the total gain at sample levels (shield counts whole shields only):

${upgradeCost}
${upgradeMarks}
## Items (coins, single use, ${C.TUNING.traySlots} slots)
${t(['Item', 'Price', 'Effect', 'Needs blueprint'], Object.values(C.NOTIONS).map(n => [n.name, n.price, n.desc, chart(n.chart)]))}
A quick shop opens after every wave with three items: buy one, or keep your coins. Destroyed Lappets sometimes drop a random item.

## Power-ups (temporary, dropped by destroyed enemies, ${Math.round(C.TUNING.charmChance * 100)}% chance)
${t(['Power-up', 'Lasts', 'Effect', 'Upgraded form (bought with gems, permanent)', 'Row', 'Gems', 'Upgraded effect'], Object.values(C.CHARMS).map(c => [c.name, c.dur ? c.dur + ' s' : 'instant', c.desc].concat(c.up ? [c.up.name, c.up.tier + 1, c.up.cost, c.up.desc] : ['', '', '', ''])))}

Upgrades are on the Perks tab of the hideout. Row 1 is open from the start; each later row opens once any two from the row before are owned.
## Perks (gems, permanent; each row unlocks left to right)
Perks come in ${C.PATTERN.tiers.length} tiers: ${C.PATTERN.tiers.map(x => x.name).join(', ')}. The second tier opens once ${C.PATTERN.tiers[1].need} perks of the first are owned, the third once ${C.PATTERN.tiers[2].need} of the second are owned.

${t(['Tier', 'Row', 'Perk', 'Gems', 'Effect'], C.PATTERN.rows.flatMap(r => r.nodes.map(id => [C.PATTERN.tiers[r.tier || 0].name, r.name, C.PATTERN.nodes[id].name, C.PATTERN.nodes[id].cost, C.PATTERN.nodes[id].desc])))}
## Finds (found in a run, last for that run)
A find is offered by elite moths (${pct(FD.eliteBase)} base chance) and as a choice of ${FD.bossOffer} after every boss. ${Object.keys(C.FINDS).length} finds in ${Object.keys(FF).length} families; rarity weights ${Object.values(C.FIND_RARITY).map(r => r.name + ' ' + r.weight).join(', ')}. Finds you already hold in a family are ${FD.ownedBias} times as likely to be offered again, so families build up. Owning ${FF.guard.at[0]} or ${FF.guard.at[1]} finds of one family adds a bonus.

${findFamilies}
${findTable}
## Heirlooms (bought once, worn between runs)
Wear two at a time (three with the Heirloom Hook perk). Each gives something and takes something away. One built for a weapon or ship does nothing in another slot.

${heirloomShop}
### Keepsakes
A keepsake is an heirloom a boss drops: a ${pct(FD.keepsake)} chance on Normal, and ${FD.keepsakeHard ? 'certain the first time you beat that boss on Hard or above' : 'no better on Hard'}.

${keepsakeTable}
## The Exchange
${exchangeText}

${exSample}
Quotes above are the first trade of a day (no earlier trades to raise the price).

## The Fray dial
A 0 to ${F.max} dial on top of any difficulty mode. Each step makes moths and bosses ${pct(F.hp)} tougher, ${pct(F.speed)} faster and fire ${pct(F.fire)} more often, and pays ${pct(F.pay)} more coins and gems. Nine twists switch on at fixed steps and stay on above them.

${frayRows}
## The bomb
${bombText}

## Wave parts
A wave is assembled from parts drawn from a shuffled deck for each run: a formation, an entry, twists, and a dive mix. The third wave of every stage shows a preview of that stage's boss attacks. Gentle parts are used early; demanding ones come in with the stages.

${waveForms}
${waveEntries}
${waveDives}
${waveTwists}
${wavePreviews}
Bonus waves: ${sampler.count} moths, ${sampler.pts} points each, ${sampler.perfectPts} points and ${sampler.perfectSilk} gems for all of them.

${waveBonus}
## Blueprints
${t(['Blueprint', 'Unlocks', 'Dropped by'], Object.values(C.CHARTS).map(c => [c.name, c.unseals, c.from]))}`;
fs.writeFileSync(path.join(__dirname, '..', 'DESIGN.md'), md);
console.log('DESIGN.md written');
