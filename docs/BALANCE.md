# Balance, economy and variety tests

Three node tests (all in strict mode, see below) measure what the combat and progression plan (`docs/progression-plan.html`, sections 3, 4, 5, 8, 9 and 10) is tuned against. They run on the real sim (60 Hz, fixed seeds, no rendering), read weapons, ships, bosses, shop and waves from content at run time, and print the same numbers every run. They were built before the systems change, so every other stream tunes against them.

## How to run

```
node test/balance.js                  weapons, bosses, uptime, specials, bomb (about 2 minutes)
node test/economy.js                  money over 40 runs, the exchange, and a check that the removed Coin Exchange perk pays nothing (about 1 minute)
node test/variety.js                  wave formations, entries, twists (under a second)
```

Options on all three: `--report` prints everything and never fails (exit 0); `--only <part>[,<part>]` runs part of it.
Parts: balance `weapons | bosses | uptime | specials | bomb`; economy `dry | exchange | perk`; variety `runs | stage1 | twists | bonus | seeds` (`--legacy` also prints what the game before the rework looked like: one grid, one entry).

**Strict is on.** The file `test/balance.strict` exists, so any check outside its band exits 1 (the env var `BALANCE_STRICT=0` turns it off for one run; `--report` always prints only and exits 0). A harness fault (a boss bot throwing, a fight that errors) exits 2 in either mode unless `--report`.

**Time.** Measured 2026-12-04, three runs at once on a shared machine: `balance.js` 1 min 44 s (weapons 77 s, specials 20 s, bosses 8 s), `economy.js` 1 min 5 s, `variety.js` 0.2 s. It is sampled: boss times average 5 seeds, wave clears 3 seeds on 5 representative waves, specials 3 seeds, weapon forks are limited to the first two options of the first two forks (at most 4 variants per weapon).

Files: `test/balance.js`, `test/economy.js`, `test/variety.js`, and helpers in `test/lib/` (`core.js` loading, profiles, bands and tables; `fight.js` one boss fight with the uptime probe; `bots.js` the boss bots; `econ.js` the shop model, buyer, bot and expected build). The bands are in one table at the top of `test/balance.js`.

## Bands

| What | Band | Where it comes from |
|---|---|---|
| Weapon on its own job | within 15% of the best weapon on that metric | plan section 4 |
| Weapon overall | within 40% of the best (mean of mid-range DPS, weak-spot DPS, wave clear, row coverage, boss kill speed, each as a share of the best) | plan section 4 |
| Boss fight length, expected build, bosses 1 to 4 | 45 to 70 s | plan section 3 |
| Boss fight length, full build, bosses 1 to 4 | 25 to 40 s | plan section 3 |
| Bosses 5 to 7 | 70 to 100 s expected, 40 to 60 s full | plan section 3 |
| Moth King | 110 to 140 s expected, 65 to 85 s full | plan section 3 |
| Each phase, expected build | 20 to 40 s | plan section 3 |
| Upgrades shorten a fight | full build faster than expected build | plan section 3 |
| New player never stuck | bot that ignores the mechanic takes at most 3 times the proper bot ("several times") | plan section 3 |
| Boss damageable uptime | at least 65% of the fight, on both builds | plan section 3 |
| Special in waves | any one of: 20% of enemy health in 8 s, 15% of moths killed, 8 bullets cleared | chosen: a special that does none of these is not worth the button |
| Special in bosses | on average at least 3 s worth of the ship's own fire in a 10 s window, and at least 1 s on 75% of the bosses | chosen: a special charges about every 20 to 30 s of a fight, below 3 s it is not worth the attention |
| Bomb | hits every moth (99%+); bullets left right after at most 15% of before; no more than 4 new bullets in the next 0.5 s (the firefly bug throws a ring); 4 to 8% of a boss; at least 40% of the fray meter; stock of 3 | plan section 5 |
| Always something to buy | still something buyable after run 40, coins and gems separately, competent and average player | plan section 10 |
| Exchange | no profit loop, round trip loses, rates back to base after 8 hours | plan section 8 |
| Coin Exchange perk | removed; the check passes while the perk is gone | plan section 1 |
| Variety | at least 12 distinct (formation, entry) pairs per run, none repeated, stage 1 only gentle parts and no twists, 1 or 2 twists per wave from stage 2, a different bonus figure each stage | plan section 9 |

Definitions that matter:

- **Fight length** is the time with the boss able to act, from a flawless never-hit bot ("proper" bot that plays the mechanic, god mode). It is a floor, not a human time. It excludes the stage intro and entrance (about 2.4 s), so it runs that much below the old `tools/bossbot.js` numbers.
- **Uptime** is the share of the fight in which the best shot (any weak spot or the body) would do at least its sheet damage (multiplier 1 or more). It asks the boss itself, with a near-zero shot through `sim.bossHit`, so it does not depend on the boss's internal fields. Armour hits (0.15 to 0.6), shields, hidden and reflecting states do not count.
- **Expected build** is what the audit's competent player has earned when they first meet each boss, spent by a buyer that saves for damage, fire rate and weapon levels on the Double Stitch lead and Single Stitch bobbin (the pair the repo's boss loadout uses). Income is the economy audit's A4 table (cumulative coins and gems after runs 1 to 5 and 8: 424/6, 1,615/26, 3,752/56, 8,553/123, 14,071/219, 36,345/629), read as "boss k is met in about run k with everything earned in the runs before" (runs 6 and 7 interpolated; boss 1 is a fresh ship, as in `src/bosses.js`). The income is fixed so the expected build does not move when waves or bosses change; what it buys comes from the live shop, so it moves when prices, caps or levels change. The table is `INCOME_AT_BOSS` in `test/lib/econ.js`.
- **Full build** (rework: bosses, the lead's definition) is every weapon at its top level (X) with its forks (first option), every ship upgrade at level X, every perk except the exchange perk, no finds or heirlooms, Sharps ship, lead Double Stitch with Single Stitch on the bobbin (`test/lib/econ.js` `fullBuild`), flown at **Fray step 20** with every twist of that step (`FULL_FRAY`). At step 0 that ship is 4 to 11 times as fast at a boss as the expected build, so no boss health that suits the expected build can hold it to the plan's 25 to 85 s; boss health grows with the Fray dial (per boss, `FRAY_HP` in `src/bosses.js`), never with the player's upgrades (docs/DEPARTURES.md, "Rework: bosses"). Specials and the bomb are measured on the same build. The weapon tests keep `core.js` `fullProfile` (tempers at XV, step 0): they compare weapons with each other.
- **Ignore bot** (boss tests): the mean of 3 seeds of a bot that only sits under the weak spot and shoots must be 1.3 to 3 times the proper bot's (the balance test checks at most 3, on seed 1).
- **Weapon tests** put one weapon, solo, on the full ship: damage per second on a lone target at 3, 8 and 14.4 units (and a boss-body-sized one), how much of a row of 27 targets one second of fire hits, wave clear time with an auto-aim pilot that flies the home row or forward (whichever is faster for that weapon), with enemy health x6 so the clear is limited by damage instead of by the moths arriving, kill time against all 8 bosses, and hits taken by a ship that never moves. Each weapon has one job metric (`soft`, `mid`, `clear`, `cover`, `armour`, `defence`, `overall`); unknown weapons are placed by the words in their `job`, or set `jobMetric` in content. When a weapon has forks, each metric takes its best variant.
- **Economy income** is the economy bot in `test/lib/econ.js` (it flies real runs) with skill proxies `aid 20` (competent) and `aid 8` (average) flying real runs for 12 runs, then the mean of the last three runs for the rest, with a buyer spending everything at every hideout visit.

## Current baseline (2026-12-04)

Run on `release-prep` with `node test/balance.js --report`, `node test/economy.js --report` and `node test/variety.js --report`. All three pass in strict mode: balance 126 checks, economy 11, variety 11, none outside its band. The sim is deterministic, so these numbers repeat; they change only when content or the sim changes. Refresh this section by rerunning the three commands.

### Weapons (balance.js, part weapons)

All 12 weapons at level X with their best fork variant, solo, on the fully upgraded ship.

```
weapon       lv          fork   near   mid  soft   body  cover  clear s  boss s  hits      job  job score  overall
-----------  --  ------------  -----  ----  ----  -----  -----  -------  ------  ----  -------  ---------  -------
running      10    point+long   50.5  54.7  55.0   56.1     4%     11.1      13     1     soft        92%      69%
backstitch   10    tight+lock   57.1  54.9  52.7   53.8    30%     12.8      23     1  overall        89%      68%
chain        10   long+branch   45.8  43.8  41.9   41.9    33%      6.9      31     0    clear       100%      69%
herringbone  10     fan+shrap  242.1  65.6  15.3   83.6    41%      7.8      16     0    clear        89%      75%
knot         10   slip+french   46.6  46.5  42.6   42.9    48%      7.5      29     0    clear        92%      74%
cross        10  wide+through   34.6  48.1  40.8   67.2    50%      7.9      27     0    cover        96%      75%
couching     10   needle+glow   39.7  39.7  39.7   39.7    41%      7.8      20     0   armour        92%      72%
satin        10    deep+gloss   65.2  62.7  60.1   60.9    19%     11.8      21     2      mid        96%      71%
daisy        10    bloom+ever   63.0  59.5  56.0   57.7    11%     10.9      23     0  defence       100%      66%
feather      10    down+plume   47.2  45.0  44.1   44.7    48%      7.7      28     0    cover        93%      75%
blanket      10    tight+pair   54.2  28.2  36.8  150.0    52%      7.8      15     0    clear        89%      76%
pins         10       map+hat  137.0  53.8   2.3   10.7    46%      7.8      31     0    clear        89%      61%
```

Job score is the share of the best weapon on that weapon's own metric (band 85%); overall is the share of the best on the mean of five metrics (band 60%). Pins is the lowest overall (61%, the least margin); every weapon is inside both bands.

### Expected build at each boss

```
boss         budget coins  budget gems               weapons                               tempers        lead   bobbin
-----------  ------------  -----------  --------------------  ------------------------------------  ----------  -------
greatlappet             0            0              running1  point0 eye0 ply0 pace0 magnet0 luck0     running        -
tinea                 424            6  running1 backstitch1  point0 eye0 ply0 pace0 magnet0 luck0  backstitch  running
greatwick            1615           26  running1 backstitch2  point2 eye1 ply1 pace1 magnet0 luck0  backstitch  running
atlas                3752           56  running2 backstitch3  point2 eye2 ply2 pace2 magnet0 luck0  backstitch  running
unraveller           8553          123  running3 backstitch3  point4 eye3 ply3 pace2 magnet2 luck1  backstitch  running
beetle              14071          219  running3 backstitch3  point5 eye4 ply4 pace3 magnet2 luck2  backstitch  running
empress             21500          360  running3 backstitch3  point5 eye5 ply5 pace5 magnet2 luck2  backstitch  running
king                28900          495  running4 backstitch4  point6 eye5 ply6 pace5 magnet2 luck2  backstitch  running
```

### Bosses and uptime (parts bosses and uptime)

```
boss         expected s     band  full s   band  phases (expected s)  uptime exp  uptime full  ignore-bot s  ignore/proper  avg mult
-----------  ----------  -------  ------  -----  -------------------  ----------  -----------  ------------  -------------  --------
greatlappet        50.8    45-70    31.7  25-40                29/22         82%          82%           115           2.27      1.39
tinea              56.0    45-70    34.0  25-40                29/27         79%          88%            89           1.58      1.86
greatwick          55.9    45-70    34.4  25-40                28/28         91%          87%            95           1.70      2.09
atlas              60.3    45-70    34.6  25-40                29/31         89%          84%           137           2.27      1.87
unraveller         83.3   70-100    51.0  40-60             29/29/24         68%          72%           212           2.55      1.63
beetle             78.6   70-100    54.8  40-60             30/26/23         89%          83%           143           1.82      2.06
empress            86.0   70-100    49.0  40-60             30/29/28         81%          74%           237           2.76      2.27
king              125.3  110-140    70.5  65-85          34/30/36/26         82%          76%           211           1.68      2.18
```

Every boss is inside its expected and full-build bands, every phase is 20 to 40 s on the expected build, and a bot that ignores the mechanic takes at most 2.8 times as long as the proper bot (band: 3).

### Specials (part specials)

```
ship                special  wave hp  wave kills  bullets  boss s (mean)  bosses helped  greatl  tinea  greatw  atlas  unrave  beetle  empres  king
----------  ---------------  -------  ----------  -------  -------------  -------------  ------  -----  ------  -----  ------  ------  ------  ----
sharps              Tie Off       1%          2%     30.3            9.9           100%     5.9   14.4     5.7    2.9    24.1     8.2     9.2   9.1
between        Basting Line      -1%         -0%     24.5           15.6           100%     7.6   25.2     2.1    2.1    44.8    10.4     8.9  23.9
darner                 Darn       0%          1%     22.8            9.1           100%    12.8    2.0     2.4    7.4    27.4     7.7    11.1   1.9
chenille              Lasso      -0%         -1%     14.3           21.4            88%     5.2   12.3    11.6   18.9    30.0     0.0    26.3  66.9
sail              Full Sail      -2%         -5%     12.5           19.6           100%    30.2   15.3     7.4    3.1    45.6    13.4    12.3  29.3
beading     String of Beads       0%          4%      9.0           18.1            75%     3.5   -0.0     8.2   13.3     6.1     0.0    23.3  90.6
quilter               Quilt       1%         -3%     17.2            8.5            88%     6.3   13.7     0.9    1.4    22.1     4.3     7.2  12.4
embroidery        Signature       0%          4%     30.0            6.8           100%     6.9   10.2     4.3    8.0     5.8     5.9     5.6   7.6
tapestry               Loom       0%          1%     18.2           19.1           100%     8.4    3.9     8.0   10.8    62.1    17.2    12.2  30.0
```

### Bomb (part bomb)

```
wave               moths  moths hit  bullets before  right after  new in 0.5 s
-----------------  -----  ---------  --------------  -----------  ------------
S1W1                  29       100%               4            0             0
S4W2                  41       100%               6            0             0
S6W2                  23       100%               8            0             0
S8W3                  39       100%              21            0             0
firefly wave S5W2     41       100%              13            0             0
boss         damage (share of its health)  fray gained
-----------  ----------------------------  -----------
greatlappet                            6%         0.50
tinea                                  2%         0.50
greatwick                              6%         0.50
atlas                                  6%         0.50
unraveller                             6%         0.50
beetle                                 6%         0.50
empress                                6%         0.50
king                                   6%         0.50
```

### Economy (economy.js)

A competent player (aid 20) and an average one (aid 8). Both still have something to buy after run 40, coins and gems separately (the band). Selected runs:

```
competent
run  stage     result  coins earned  gems earned  coins bank  gems bank  coins left to buy  gems left to buy  items left
---  -----  ---------  ------------  -----------  ----------  ---------  -----------------  ----------------  ----------  ---------
1       12    snapped          1852           29          22          4              21990               980          35           
2       39    snapped          9567          149          49         28              31650              1785          45           
3       40        won         11080          190         629         18              40700              2480          49           
4       40        won         15828          174         387         17              43597              2685          48           
5       40        won         15795          182         132          4              46598              2580          44           
6       40        won         12619          189         521         13              47552              2400          40           
8       40        won         19714          184         161         45              43317              2910          38           
10      40        won         18872          182         463         71              54727              2710          36           
12      40        won         22295          184        1674         89              71302              2460          34           
15      40  projected         21808          183         798         28              86616              2020          30  projected
20      40  projected         21808          183         747         88             112654              1735          26  projected
30      40  projected         21808          183         801         73             134045              1505          20  projected
40      40  projected         21808          183        1205        253             196220              1195          18  projected

average
run  stage     result  coins earned  gems earned  coins bank  gems bank  coins left to buy  gems left to buy  items left
---  -----  ---------  ------------  -----------  ----------  ---------  -----------------  ----------------  ----------  ---------
1        9    snapped          1245           18          15         18              20640               855          34           
2       39    snapped          9847          147         122         15              31150              1695          44           
3       39    snapped         10905          157         277         12              40810              2260          49           
4       40        won         15809          184         306         26              43500              2730          49           
5       40        won         13506          190          52         31              44214              2635          44           
6       40        won         13422          191          94         47              42594              2460          39           
8       40        won         19314          179         287          6              43954              2910          39           
10      40        won         18652          180         162         26              56940              2710          37           
12      40        won         18198          179         170         66              67894              2440          35           
15      40  projected         17886          180         642        106              77806              2160          31  projected
20      40  projected         17886          180        1608         46              97586              1710          26  projected
30      40  projected         17886          180         523         46             125632              1550          21  projected
40      40  projected         17886          180        1303        226             160605              1120          18  projected
```

The Exchange: round trips lose money at every size, no random buy/sell sequence ends in profit, and prices return to base after 8 hours.

```
gems  coins to buy them  coins for selling them  round trip returns
----  -----------------  ----------------------  ------------------
1                   150                      40                0.27
5                   796                     188                0.24
10                 1720                     350                0.20
50                16920                    1043                0.06
```

### Variety (variety.js)

12 formations, 8 entries and 10 twists per run, 24 distinct pairs with no repeats, stage 1 gentle with no twists, 8 different bonus figures, the same seed gives the same deck.

```
seed  formations  entries  distinct pairs  repeated pairs  twists used  distinct layouts on the cloth  built differs from deck  previews
----  ----------  -------  --------------  --------------  -----------  -----------------------------  -----------------------  --------
1             12        8              24               0           10                             20                        0         8
2             12        8              24               0           10                             21                        0         8
3             12        8              24               0           10                             20                        0         8
4             12        8              24               0           10                             21                        0         8
5             12        8              24               0           10                             19                        0         8
6             12        8              24               0           10                             19                        0         8
7             12        8              24               0           10                             20                        0         8
8             12        8              24               0           10                             19                        0         8
```

## Names the tests rely on

See the "Shared names" section of `docs/archive/REWORK.md` (weapon levels and forks, `bossHit`, `boss.frayed`, the bomb stock and `bomb` input, the exchange spec, the wave deck, the shop functions). Everything is read from content at run time. Older baselines (before the rework, and after the boss rework on 2026-11-25) are in git history.
