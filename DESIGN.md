# String Theory: design tables

Generated from `src/content.js` by `tools/design-doc.js`. Edit the content file, not this one.

## A run
A run is 8 stages. Every stage is three waves, a bonus wave, then a boss. After each stage you visit the hideout, then pick a route to the next stage.

| Stage | Route choices | Wave 1 | Wave 2 | Wave 3 | Boss |
|---|---|---|---|---|---|
| Stage 1 | Selvage Edge | 2 Spinners, 12 mid-row, 16 Nibblers | 4 Spinners, 16 mid-row, 20 Nibblers | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, 2 Hawks | The Great Lappet |
| Stage 2 | Moth-thick or Old Darn | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, 3 Hawks | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, 4 Hawks | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, 4 Hawks, 2 Loopers | Mother Tinea |
| Stage 3 | Thin Cloth or Boro Square | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, 4 Hawks, 2 Loopers | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, Wicks, 4 Hawks, 3 Loopers | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, Wicks, 5 Hawks, 3 Loopers, Silkworms | The Great Wick |
| Stage 4 | Atlas Reach or Lantern Field | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, Wicks, 5 Hawks, 3 Loopers, Silkworms | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, Wicks, 5 Hawks, 4 Loopers, Weevils | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, Wicks, 6 Hawks, 4 Loopers, Weevils, Silkworms | The Atlas |
| Stage 5 | The Loose End | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, Wicks, 6 Hawks, 4 Loopers, Weevils | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, Wicks, 6 Hawks, 5 Loopers, Fireflies, Silkworms | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, Wicks, 7 Hawks, 5 Loopers, Weevils, Fireflies | The Unraveller |
| Stage 6 | The Lining or Mothball Row | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, 7 Hawks, 5 Loopers, Weevils, Fireflies, Silkworms | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, Wicks, 7 Hawks, 5 Loopers, Weevils, Fireflies | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, 8 Hawks, 6 Loopers, Weevils, Fireflies, Silkworms | The Carpet Beetle |
| Stage 7 | Silk Road or Loom Shadow | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, Wicks, 8 Hawks, 6 Loopers, Weevils, Fireflies, Silkworms | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, 8 Hawks, 6 Loopers, Weevils, Fireflies, Silkworms | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, Wicks, 9 Hawks, 7 Loopers, Weevils, Fireflies, Silkworms | The Silk Empress |
| Stage 8 | Heart of the Cloth | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, Wicks, 9 Hawks, 7 Loopers, Weevils, Fireflies, Silkworms | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, Wicks, 10 Hawks, 7 Loopers, Weevils, Fireflies, Silkworms | 4 Spinners, 16 mid-row, 20 Nibblers, Lappets, Wicks, 10 Hawks, 8 Loopers, Weevils, Fireflies, Silkworms | The Moth King |

## Routes
| Route | Bonus |
|---|---|
| Selvage Edge | none |
| Moth-thick | More enemies per wave; coins are worth 50% more |
| Old Darn | A perfect bonus wave pays double gems |
| Thin Cloth | More Wicks; blueprints drop twice as often |
| Boro Square | Restores 1 shield after every wave |
| Atlas Reach | More Hawks; the boss pays 4 extra gems |
| Lantern Field | Power-ups drop twice as often |
| The Loose End | none |
| The Lining | Fewer enemies per wave; coins are worth 25% less |
| Mothball Row | Enemies have 25% more health; the Carpet Beetle knocks mothballs loose; gems from the boss are doubled |
| Silk Road | Spinners always drop a gem |
| Loom Shadow | Power-ups drop twice as often; enemy shots are 20% faster |
| Heart of the Cloth | none |

## Bonus wave
40 moths fly a set pattern and never shoot. Each is worth 100 points. Destroying all 40 pays +2400 points and 3 gems (double on Old Darn).

## Money
- **Coins**: dropped by destroyed enemies, multiplied by your combo. Buy weapons, weapon levels, forks, upgrades, items and most heirlooms. Kept after game over.
- **Gems**: from Spinners (1), bosses (5, 5, 6, 8, 12, 14, 16, 25), every stage cleared (2) and perfect bonus waves. Buy ships, perks, power-up upgrades, the weapons Lazy Daisy, Feather Stitch, Blanket Stitch, Tacking Pins, the top weapon levels, one fork per weapon and the weapon and ship heirlooms. Gems and coins also trade at the Exchange (below).
- **Combo**: every 8 kills without a 2.5s gap adds x0.5, up to x5. Score takes the full multiplier, coins a quarter of the bonus. Taking a hit resets it.
- **Bonuses**: no-damage wave 12 coins x stage number, doubled on a boss; best combo of 12 or more pays the combo count in coins.

## Difficulty
Enemy health rises 20% per stage, speed 4%, shot speed 5%.

| Mode | Enemy health | Speed | Fire rate | Score and rewards | Unlocks after |
|---|---|---|---|---|---|
| Normal | x1 | x1 | x1 | x1 | start |
| Hard | x1.5 | x1.15 | x1.25 | x1.5 | finishing a Normal run |
| Nightmare | x2.2 | x1.3 | x1.6 | x2.2 | finishing a Hard run |

## Enemies
| Enemy | Hits | Score (in formation / diving) | Coins | Behaviour |
|---|---|---|---|---|
| Nibbler | 1 | 50 / 100 | 1 | Dives in pairs, then flies back to its place. |
| Casebearer | 2: armour, then body | 80 / 160 | 2 | Armoured: its shell absorbs the first hit. |
| Spinner | 2 | 150 / 400 / 800 escorted | 3 + 1 gem | Squad leader. Uses a capture beam that steals a life. Destroy it to win the ship back. |
| Lappet | 1, then splits | 100 / 200 | 2 | Splits into two Nibblers when destroyed. |
| Hawk | 1 | 120 / 240 | 2 | Flies straight down the screen, shooting as it goes. |
| Looper | 2 | 100 / 200 | 2 | Crosses the screen dropping floating mines. Shoot the mines to clear them. |
| Weevil | 2 | 180 / 360 | 3 | Tough. Charges straight down at where you are standing. |
| Firefly | 1 | 150 / 300 | 2 | Explodes into a ring of shots when destroyed. Keep your distance. |
| Silkworm | 2 | 140 / 280 | 3 | Sits in formation and fires aimed shots. Destroy it first. |
| Shield Bug | 1 | 160 / 320 | 3 | Holds a shield in front while it keeps formation: straight shots bounce off. Hit it from an angle, with a blast or a beam, or when it dives. |
| Wick | 1 | 200 / 400 | 3 | Carries a fireball. If it reaches the bottom it leaves a burning patch. |

## Bosses
| Boss | Health | Score | Gems | Phases | Weak spot | Blueprints dropped | Keepsake |
|---|---|---|---|---|---|---|---|
| The Great Lappet (stand-in, not in the art bible) | 150 | 2000 | +5 | 1. Fires spreads of shots<br>2. Spawns Lappets that split when destroyed | The pale stripe down her back | Brass Button blueprint, Lazy Daisy blueprint | Lappet's Spangle |
| Mother Tinea | 230 | 3000 | +5 | 1. Spawns Nibblers from her wings<br>2. Sends a net down the screen with one gap to fly through | Her belly | Spread Stitch blueprint, Darner blueprint | Tinea's Silk Net |
| The Great Wick (stand-in, not in the art bible) | 300 | 4000 | +6 | 1. Drops fireballs that leave burning patches<br>2. Calls in Wicks carrying more fireballs | The fireball it carries | Level IV blueprint, Feather Stitch blueprint | Wick Stub |
| The Atlas | 380 | 5000 | +8 | 1. Fires aimed shots from the eyespots on her wings<br>2. Strikes down whole columns after a warning | The pale spots on her wings | Chain Stitch blueprint, Chenille blueprint | Atlas's Map Pin |
| The Unraveller | 480 | 8000 | +12 | 1. Fires wide spreads and drops mines<br>2. Adds light beams that fill whole columns<br>3. Pulls your ship toward it | Its mouth, only while it is open | Beading blueprint, Wire Laser blueprint | Unraveller's Loose End |
| The Carpet Beetle (new, not in the art bible) | 600 | 10000 | +14 | 1. Rains shots and sends Weevils charging<br>2. Strikes columns and drops mines<br>3. Everything at once, faster | Its head; the shell shrugs off most damage | Cross Stitch blueprint, Quilter blueprint | Beetle's Plate |
| The Silk Empress (new, not in the art bible) | 720 | 12000 | +16 | 1. Weaves nets and fires swaying silk<br>2. Calls Spinners and Silkworms to guard her<br>3. A storm of silk rings | Her body, between the wings | Satin Stitch blueprint, Embroidery blueprint | Empress's Cocoon Silk |
| The Moth King (new, not in the art bible) | 950 | 20000 | +25 | 1. Sends his swarm and fires spreads<br>2. Aimed shots and column strikes<br>3. Light beams and nets<br>4. Everything he has | His eyes, under the crown | Tapestry blueprint, Tacking Pins blueprint | The King's Jewel |

Hits on the weak spot do double damage; anywhere else 0.6. The Unraveller only takes full damage while its mouth is open.

## Weapons (kept forever)
4 of the 12 weapons are bought with gems; the rest with coins. Every weapon has 10 levels: level up with coins (the top levels also cost gems), choose a fork at levels IV and VII, and reach a mastery at the top. A pairing is active when the lead weapon is mastered (level X) and its named partner is on the bobbin; both weapons then get the matched bonus.

| Weapon | Job | Price | Needs blueprint | Pairs with | Mastery (top level) |
|---|---|---|---|---|---|
| Single Stitch | Precision | Starter | none | Wire Laser: **Plumb Line**. Single Stitch pierces everything; the Wire Laser charges a quarter faster. | **Gold Needle**: Every fifth shot is a gold needle: it goes through everything, hits harder and frays three times as fast. |
| Double Stitch | All-rounder | 350 coins | none | Lazy Daisy: **Back to Back**. Double Stitch fires one more shot; the Lazy Daisy grows two more petals. | **Second Row**: Every volley is followed by a lighter second row. |
| Chain Stitch | Swarms | 500 coins | Chain Stitch blueprint | Feather Stitch: **Flock**. Chain Stitch jumps once more; Feather Stitch fires one more shot. | **Live Chain**: Every jump cuts the enemy bullets along its path. |
| Spread Stitch | Crowds, up close | 650 coins | Spread Stitch blueprint | Knot Bomb: **Close Quarters**. Spread Stitch shots cut the enemy bullets they touch; Knot Bomb blasts are a third wider. | **Herringbone**: Two outer shots bounce off the walls of the cloth. |
| Knot Bomb | Area and bullets | 700 coins | Knot Bomb blueprint | Spread Stitch: **Close Quarters**. Knot Bomb blasts are a third wider; Spread Stitch shots cut the enemy bullets they touch. | **Granny Knot**: Every blast throws four small knots outward that burst too. |
| Cross Stitch | Angles and edges | 800 coins | Cross Stitch blueprint | Blanket Stitch: **Selvedge**. Cross Stitch bounces once more; Blanket Stitch throws one more loop. | **Mirror Cross**: The first bounce sends a second shot back the other way. |
| Wire Laser | Armour breaker | 900 coins | Wire Laser blueprint | Single Stitch: **Plumb Line**. The Wire Laser charges a quarter faster; Single Stitch pierces everything. | **Live Wire**: Every beam arcs out to the two nearest enemies beside it. |
| Satin Stitch | Melts one target | 1,000 coins | Satin Stitch blueprint | Tacking Pins: **Pinned Down**. Satin Stitch builds twice as fast; Tacking Pins keep two more pins in the cloth. | **Sheen**: At full strength the stream turns gold and frays bosses. |
| Lazy Daisy | Defence | 60 gems | Lazy Daisy blueprint | Double Stitch: **Back to Back**. The Lazy Daisy grows two more petals; Double Stitch fires one more shot. | **Daisy Chain**: A second ring of petals turns the other way, blocking bullets. |
| Feather Stitch | Hits what you cannot line up | 80 gems | Feather Stitch blueprint | Chain Stitch: **Flock**. Feather Stitch fires one more shot; Chain Stitch jumps once more. | **Great Feather**: Every sixth shot is a great feather that goes through everything. |
| Blanket Stitch | Loops and lines | 100 gems | Blanket Stitch blueprint | Cross Stitch: **Selvedge**. Blanket Stitch throws one more loop; Cross Stitch bounces once more. | **Buttonhole**: At the top of every loop it throws three stitches outward. |
| Tacking Pins | Control | 120 gems | Tacking Pins blueprint | Satin Stitch: **Pinned Down**. Tacking Pins keep two more pins in the cloth; Satin Stitch builds twice as fast. | **Pinwheel**: A pin that comes loose spins and fires a ring of eight stitches. |

### Single Stitch
One fast, precise shot. Hits weak spots 50% harder and frays bosses twice as fast. Job: Precision.

| Level | Price | What it does |
|---|---|---|
| I | Starter | One shot, straight ahead |
| II | 400 coins | Fires faster and pierces one enemy |
| III | 900 coins | Hits harder and pierces two |
| IV | 1,350 coins | Hits harder |
| V | 2,030 coins | Pierces three |
| VI | 3,040 coins | Hits harder |
| VII | 4,560 coins | Fires faster |
| VIII | 6,840 coins + 20 gems | Pierces four |
| IX | 10,260 coins + 35 gems | Hits harder |
| X | 15,390 coins + 60 gems | Mastered: every fifth shot is a gold needle |

- **Fork at level IV** (1,200 coins), pick one: **Needlepoint**: Slower, heavier shots that hit weak spots twice as hard. Or **Tacking**: Quick, light shots that pierce everything.
- **Fork at level VII** (30 gems), pick one: **Long Shot**: Shots hit harder the farther they fly, up to a third more. Or **Split End**: A shot that kills splits in two.

### Double Stitch
Shots side by side. Steady against everything. Job: All-rounder.

| Level | Price | What it does |
|---|---|---|
| I | 350 coins | Two shots side by side |
| II | 400 coins | Fires faster |
| III | 900 coins | Three shots side by side |
| IV | 1,350 coins | Shots pierce one enemy |
| V | 2,030 coins | Hits harder |
| VI | 3,040 coins | Four shots side by side |
| VII | 4,560 coins | Hits harder |
| VIII | 6,840 coins + 20 gems | Hits harder |
| IX | 10,260 coins + 35 gems | Hits harder |
| X | 15,390 coins + 60 gems | Mastered: a lighter second row follows every volley |

- **Fork at level IV** (1,200 coins), pick one: **Wide Rows**: The shots spread out to cover twice the width. Or **Close Rows**: The shots bunch together and hit 10% harder.
- **Fork at level VII** (30 gems), pick one: **Slant**: The outer shots lean outward, toward the edges. Or **Lockstitch**: Shots that land together on one target hit harder.

### Chain Stitch
A hit jumps on to nearby enemies. Every jump frays a boss a little. Job: Swarms.

| Level | Price | What it does |
|---|---|---|
| I | 500 coins | Hits jump to a second enemy |
| II | 400 coins | Hits jump to a third enemy |
| III | 900 coins | Hits jump to a fourth enemy |
| IV | 1,350 coins | Hits harder |
| V | 2,030 coins | Hits jump to a fifth enemy |
| VI | 3,040 coins | Hits harder |
| VII | 4,560 coins | Hits jump to a sixth enemy |
| VIII | 6,840 coins + 20 gems | Hits harder |
| IX | 10,260 coins + 35 gems | Hits harder |
| X | 15,390 coins + 60 gems | Mastered: the jumps cut enemy bullets |

- **Fork at level IV** (1,200 coins), pick one: **Long Chain**: Jumps reach much farther, and one more time. Or **Heavy Chain**: One jump fewer, but every jump hits at full strength.
- **Fork at level VII** (30 gems), pick one: **Branching**: The first jump splits to two enemies. Or **Lazy Loop**: Jumps can come back to an enemy already hit.

### Spread Stitch
A fan of shots, full damage up close and half at the far end. Point-blank hits fray bosses. Job: Crowds, up close.

| Level | Price | What it does |
|---|---|---|
| I | 650 coins | Three shots in a fan |
| II | 400 coins | Fires faster |
| III | 900 coins | Five shots in a wider fan |
| IV | 1,350 coins | Hits harder |
| V | 2,030 coins | Six shots |
| VI | 3,040 coins | Hits harder |
| VII | 4,560 coins | Seven shots |
| VIII | 6,840 coins + 20 gems | Hits harder |
| IX | 10,260 coins + 35 gems | Hits harder |
| X | 15,390 coins + 60 gems | Mastered: two outer shots bounce off the walls |

- **Fork at level IV** (1,200 coins), pick one: **Fan**: A wider cone with two more shots. Or **Arrowhead**: The shots meet at one point ahead and lose less with distance.
- **Fork at level VII** (30 gems), pick one: **Shrapnel**: A shot that kills bursts into three small ones. Or **Point Blank**: Hits close in do 60% more and fray bosses twice as fast.

### Knot Bomb
A slow knot that grows as it flies. The blast hits everything near and unravels bullets. Job: Area and bullets.

| Level | Price | What it does |
|---|---|---|
| I | 700 coins | A slow knot with a small blast |
| II | 400 coins | A much bigger blast |
| III | 900 coins | Fires faster |
| IV | 1,350 coins | Hits harder |
| V | 2,030 coins | Bigger blast |
| VI | 3,040 coins | Hits harder |
| VII | 4,560 coins | Fires faster |
| VIII | 6,840 coins + 20 gems | Bigger blast |
| IX | 10,260 coins + 35 gems | Hits harder |
| X | 15,390 coins + 60 gems | Mastered: every blast throws four small knots |

- **Fork at level IV** (1,200 coins), pick one: **Slip Knot**: Knots fly slower and grow twice as big. Or **Twin Knots**: Two smaller knots side by side.
- **Fork at level VII** (30 gems), pick one: **Double Knot**: Each blast bursts again a moment later at half strength. Or **French Knot**: Knots drift toward the nearest enemy.

### Cross Stitch
Diagonal shots that bounce off the walls. Bounced shots hit harder and find side weak spots. Job: Angles and edges.

| Level | Price | What it does |
|---|---|---|
| I | 800 coins | Two diagonal shots that bounce once |
| II | 400 coins | Shots bounce twice |
| III | 900 coins | Three bounces, and a third shot straight ahead |
| IV | 1,350 coins | Hits harder |
| V | 2,030 coins | Hits harder |
| VI | 3,040 coins | Hits harder |
| VII | 4,560 coins | Four bounces |
| VIII | 6,840 coins + 20 gems | Hits harder |
| IX | 10,260 coins + 35 gems | Hits harder |
| X | 15,390 coins + 60 gems | Mastered: the first bounce sends a second shot back |

- **Fork at level IV** (1,200 coins), pick one: **Wide Cross**: Flatter angles: more bounces, sooner. Or **Long Cross**: The shots start wide and cross far up the cloth.
- **Fork at level VII** (30 gems), pick one: **Ricochet**: Every bounce adds more damage. Or **Through Stitch**: Bounced shots pierce two enemies.

### Wire Laser
Charges, then fires a beam up its whole column. Goes through armour and boss shields. You fly slower while it charges. Job: Armour breaker.

| Level | Price | What it does |
|---|---|---|
| I | 900 coins | A beam through the whole column |
| II | 400 coins | Charges faster |
| III | 900 coins | Hits harder and twice as wide |
| IV | 1,350 coins | Hits harder |
| V | 2,030 coins | Hits harder |
| VI | 3,040 coins | Hits harder and wider |
| VII | 4,560 coins | Charges faster |
| VIII | 6,840 coins + 20 gems | Hits harder |
| IX | 10,260 coins + 35 gems | Hits harder |
| X | 15,390 coins + 60 gems | Mastered: the beam arcs to two enemies beside it |

- **Fork at level IV** (1,200 coins), pick one: **Wide Beam**: A beam two thirds wider that hits a little softer. Or **Needle Beam**: A thin beam that hits much harder.
- **Fork at level VII** (30 gems), pick one: **Afterglow**: The beam lingers and keeps burning for a moment. Or **Twin Wire**: Two beams, one each side of the ship.

### Satin Stitch
A rapid weaving stream. Damage builds up while it stays on target, and holds when you move to one nearby. Job: Melts one target.

| Level | Price | What it does |
|---|---|---|
| I | 1,000 coins | A rapid weaving stream of light shots |
| II | 400 coins | Two streams side by side |
| III | 900 coins | Fires faster |
| IV | 1,350 coins | Hits harder |
| V | 2,030 coins | Hits harder |
| VI | 3,040 coins | Hits harder |
| VII | 4,560 coins | Hits harder |
| VIII | 6,840 coins + 20 gems | Hits harder |
| IX | 10,260 coins + 35 gems | Hits harder |
| X | 15,390 coins + 60 gems | Mastered: at full strength the stream turns gold and frays bosses |

- **Fork at level IV** (1,200 coins), pick one: **Padded Satin**: Builds more slowly, to a much greater strength. Or **Wide Satin**: Three streams that weave wider and pierce, for crowds.
- **Fork at level VII** (30 gems), pick one: **Gloss**: At full strength the shots pierce. Or **Steady Hand**: Strength fades slowly instead of dropping when you miss.

### Lazy Daisy
Petals of thread circle your ship, block bullets and cut what comes close. The top petal throws a stitch ahead. Job: Defence.

| Level | Price | What it does |
|---|---|---|
| I | 60 gems | Four petals |
| II | 400 coins | Five petals |
| III | 900 coins | Petals hit harder |
| IV | 1,350 coins | Six petals |
| V | 2,030 coins | Petals regrow faster |
| VI | 3,040 coins | Petals hit harder |
| VII | 4,560 coins | Seven petals |
| VIII | 6,840 coins + 20 gems | Throws stitches faster |
| IX | 10,260 coins + 35 gems | Petals hit harder |
| X | 15,390 coins + 60 gems | Mastered: a second ring of petals turns the other way |

- **Fork at level IV** (1,200 coins), pick one: **Full Bloom**: Two more petals in a wider ring. Or **Tight Bud**: A close ring that spins twice as fast and cuts twice as hard.
- **Fork at level VII** (30 gems), pick one: **Seed Head**: A petal that hits bursts into three seeds. Or **Evergreen**: Petals regrow twice as fast.

### Feather Stitch
Light shots that wander toward the nearest enemy. Weaker per shot. Job: Hits what you cannot line up.

| Level | Price | What it does |
|---|---|---|
| I | 80 gems | A wandering shot, left and right in turn |
| II | 400 coins | Fires faster |
| III | 900 coins | Hits harder |
| IV | 1,350 coins | Fires faster |
| V | 2,030 coins | Hits harder |
| VI | 3,040 coins | Fires faster |
| VII | 4,560 coins | Fires faster |
| VIII | 6,840 coins + 20 gems | Hits harder |
| IX | 10,260 coins + 35 gems | Hits harder |
| X | 15,390 coins + 60 gems | Mastered: every sixth shot is a great feather that goes through everything |

- **Fork at level IV** (1,200 coins), pick one: **Quill**: Slower, heavier shots that turn hard. Or **Down**: Two light shots at a time that wander wide.
- **Fork at level VII** (30 gems), pick one: **Preen**: Shots that miss turn round and search again. Or **Plume**: A hit splits into two small feathers.

### Blanket Stitch
A shot that loops out and back, going through everything and hitting each enemy twice. Job: Loops and lines.

| Level | Price | What it does |
|---|---|---|
| I | 100 gems | A loop out and back, left and right in turn |
| II | 400 coins | A wider loop |
| III | 900 coins | Hits harder |
| IV | 1,350 coins | Hits harder |
| V | 2,030 coins | Hits harder |
| VI | 3,040 coins | Loops faster |
| VII | 4,560 coins | Hits harder |
| VIII | 6,840 coins + 20 gems | Loops faster |
| IX | 10,260 coins + 35 gems | Hits harder |
| X | 15,390 coins + 60 gems | Mastered: each loop throws three stitches from its top |

- **Fork at level IV** (1,200 coins), pick one: **Wide Loop**: Loops sweep half again as wide. Or **Tight Loop**: Narrow, quick loops that hit harder.
- **Fork at level VII** (30 gems), pick one: **Double Loop**: Each loop goes round twice, hitting three times. Or **Paired Loops**: Loops go out both sides at once.

### Tacking Pins
Pins that stick in the cloth and fire up at whatever passes over them. Job: Control.

| Level | Price | What it does |
|---|---|---|
| I | 120 gems | Four pins at a time |
| II | 400 coins | Pins fire faster |
| III | 900 coins | Pins hit harder |
| IV | 1,350 coins | Five pins at a time |
| V | 2,030 coins | Two pins at a throw |
| VI | 3,040 coins | Pins last longer |
| VII | 4,560 coins | Six pins at a time |
| VIII | 6,840 coins + 20 gems | Pins hit harder |
| IX | 10,260 coins + 35 gems | Pins fire faster |
| X | 15,390 coins + 60 gems | Mastered: a pin fires a ring of stitches as it comes loose |

- **Fork at level IV** (1,200 coins), pick one: **Map Pins**: Pins land wider apart and farther up the cloth. Or **Push Pins**: Pins fire faster but come loose sooner.
- **Fork at level VII** (30 gems), pick one: **Pincushion**: Each pin fires three ways at once. Or **Hatpin**: Pin shots go through two enemies.

## Ships (gems, kept forever)
| Ship | Price | Shield | Speed | Fire rate | Damage | Trait | Special | Needs blueprint |
|---|---|---|---|---|---|---|---|---|
| Sharps | Starter | 2 | 3 | 2 | 2 | **All-rounder**: Smaller hitbox and longer invincibility after a hit. | **Tie Off**: A ring that unravels every nearby bullet into coins. | none |
| Between | 60 | 1 | 5 | 2 | 2 | **Dodger**: Fast and fragile. Two dash charges, and dashing through bullets charges your special. | **Basting Line**: Streaks across the cloth and leaves a thread that damages whatever crosses it for three seconds. | none |
| Darner | 90 | 2 | 2 | 3 | 2 | **Wall**: Your lead weapon fires two extra side shots. | **Darn**: Weaves a patch over the cloth ahead. Enemies and bullets inside it move at half speed. | Darner blueprint |
| Chenille | 120 | 3 | 2 | 4 | 1 | **Whip**: A long, thick tether. The thread to your bobbin cuts every enemy it touches. | **Lasso**: The bobbin swings a full circle around the ship, cutting enemies and bullets. | Chenille blueprint |
| Sail | 150 | 4 | 1 | 1 | 3 | **Tank**: Slow and tough. A canvas patch blocks one bullet, then re-stitches after five seconds. Blocks one capture beam every wave. | **Full Sail**: Charges up the cloth as an invulnerable ram, then drifts back. | Sail blueprint |
| Beading | 200 | 1 | 4 | 1 | 4 | **Glass cannon**: Fragile and hard-hitting. Every shot pierces, and every tenth is a heavy bead that goes through everything. | **String of Beads**: Locks on to up to eight enemies and sends a homing bead at each. | Beading blueprint |
| Quilter | 180 | 3 | 2 | 2 | 2 | **Survivor**: Starts every wave with a one-hit pad. Eight near-misses re-stuff it. | **Quilt**: Turns nearby bullets into one point of shield. | Quilter blueprint |
| Embroidery | 220 | 2 | 3 | 2 | 1 | **Marksman**: Lead shots curve toward enemies, and the bobbin flies free to hover under the nearest one. | **Signature**: For five seconds every shot homes in and hits 50% harder. | Embroidery blueprint |
| Tapestry | 260 | 2 | 3 | 3 | 2 | **Weaver**: Two bobbins, one each side of the ship. | **Loom**: Stretches a thread across the cloth and sweeps it upward through everything. | Tapestry blueprint |

## Upgrades (coins, permanent, apply to every ship)
Upgrades have no cap. Level I costs 120 coins; the first five levels follow a fixed ladder (120, 300, 650, 1200, 2000), then each level costs 1.22 times the one before. Every upgrade uses the same price ladder; what a level adds tapers, so late levels are a long-term sink, not a power spike.

| Upgrade | Effect | Gain per level |
|---|---|---|
| Damage | Each level: shots hit harder. Level IV breaks Casebearer armour in one hit. The gain shrinks after level V (level IV needs the Level IV blueprint) | I to V: +15% each; VI to X: +8% each; XI to XX: +4% each; after XX: +2% each |
| Fire rate | Each level: fire faster. The gain shrinks after level V (level IV needs the Level IV blueprint) | I to V: +7% each; VI to X: +3.7% each; XI to XX: +1.9% each; after XX: +0.9% each |
| Shield | Levels I to III: one more hit each. After that, one more hit every fourth level, up to level XV | I to III: +1 shield each; after III: +0.25 shield each; ceiling +6 shield |
| Speed | Levels I to III: move faster. After that each level adds less, and the ceiling is close | I to III: +1.5 speed each; after III: +0.5 speed each, 15% smaller than the one before |
| Magnet | Levels I to III: pull in coins and pickups from 35% farther away. After that each level adds less | I to III: +35% each; IV to VI: +15% each; VII to X: +6% each; after X: +2% each; ceiling +180% |
| Luck | Levels I to III: power-ups and blueprints drop 20% more often. After that each level adds less | I to III: +20% each; IV to VIII: +8% each; IX to XV: +3% each; after XV: +1% each; ceiling +140% |

Price of each level, total from zero, and the total gain at sample levels (shield counts whole shields only):

| Level | Price of this level | Total from zero | Damage gain | Fire rate gain | Shield gain | Speed gain | Magnet gain | Luck gain |
|---|---|---|---|---|---|---|---|---|
| I | 120 | 120 | +15% | +7% | +1 shield | +1.5 speed | +35% | +20% |
| III | 650 | 1,070 | +45% | +21% | +3 shield | +4.5 speed | +105% | +60% |
| V | 2,000 | 4,270 | +75% | +35% | +3 shield | +5.43 speed | +135% | +76% |
| X | 5,405 | 23,155 | +115% | +53.7% | +4 shield | +6.76 speed | +174% | +106% |
| XV | 14,609 | 74,194 | +135% | +63% | +6 shield | +7.36 speed | +180% | +121% |
| XX | 39,485 | 212,138 | +155% | +72.4% | +6 shield | +7.62 speed | +180% | +126% |
| XXX | 288,420 | 1,592,600 | +175% | +81.7% | +6 shield | +7.79 speed | +180% | +136% |

| Upgrade | Every fifth level from X adds |
|---|---|
| Damage | X: Weak spots (Boss weak spots take 10% more); XV: Weak spots II (Boss weak spots take another 10% more); XX: Weak spots III (Boss weak spots take another 10% more); XXV: Weak spots IV (Boss weak spots take another 10% more); XXX: Weak spots V (Boss weak spots take another 10% more) |
| Fire rate | X: Quick spool (Kills fill the special meter 10% faster); XV: Quick spool II (Kills fill the special meter another 10% faster); XX: Quick spool III (Kills fill the special meter another 10% faster); XXV: Quick spool IV (Kills fill the special meter another 10% faster); XXX: Quick spool V (Kills fill the special meter another 10% faster) |
| Shield | X: Padding (Stay safe 10% longer after a hit); XV: Padding II (Stay safe another 10% longer after a hit); XX: Padding III (Stay safe another 10% longer after a hit); XXV: Padding IV (Stay safe another 10% longer after a hit); XXX: Padding V (Stay safe another 10% longer after a hit) |
| Speed | X: Light foot (Dashes come back 8% sooner); XV: Light foot II (Dashes come back 8% sooner again); XX: Light foot III (Dashes come back 8% sooner again); XXV: Light foot IV (Dashes come back 8% sooner again); XXX: Light foot V (Dashes come back 8% sooner again) |
| Magnet | X: Wide net (Pickups are pulled from 10% farther); XV: Wide net II (Pickups are pulled from another 10% farther); XX: Wide net III (Pickups are pulled from another 10% farther); XXV: Wide net IV (Pickups are pulled from another 10% farther); XXX: Wide net V (Pickups are pulled from another 10% farther) |
| Luck | X: Keen eye (Blueprints drop 10% more often); XV: Bright charms (Power-ups drop 10% more often); XX: Keen eye II (Blueprints drop another 10% more often); XXV: Bright charms II (Power-ups drop another 10% more often); XXX: Keen eye III (Blueprints drop another 10% more often) |

## Items (coins, single use, 3 slots)
| Item | Price | Effect | Needs blueprint |
|---|---|---|---|
| Thimble | 120 | Blocks the next hit. | none |
| Seam Ripper | 220 | Destroys the front row of moths. On a boss it rips a weak spot and frays it a quarter. | none |
| Beeswax | 100 | Double fire rate for 10 seconds. | none |
| Tailor's Chalk | 80 | Shows a warning line before the next 3 dive attacks. | none |
| Safety Pin | 140 | Blocks the next capture beam. | none |
| Brass Button | 400 | +1 life. Limit one per hideout visit. | Brass Button blueprint |
| Pinking Shears | 160 | Clears every enemy shot on screen without using a bomb. Does no damage. | Pinking Shears blueprint |
| Magnet Dish | 90 | Pulls every coin and pickup to your ship for 12 seconds. | none |
| Patch Kit | 200 | Restores your shield to full. | none |
| Bobbin Drone | 240 | A drone flies beside you and fires with you for 25 seconds. | Bobbin Drone blueprint |

A quick shop opens after every wave with three items: buy one, or keep your coins. Destroyed Lappets sometimes drop a random item.

## Power-ups (temporary, dropped by destroyed enemies, 5% chance)
| Power-up | Lasts | Effect | Upgraded form (bought with gems, permanent) | Row | Gems | Upgraded effect |
|---|---|---|---|---|---|---|
| Double Coins | 12 s | Coins are worth double. | Triple Coins | 1 | 25 | Coins are worth triple and fly straight to your ship. |
| Rapid Fire | 10 s | Fire 60% faster. | Overdrive | 2 | 70 | Fire twice as fast. Every kill adds half a second. |
| Piercing Shots | 8 s | Shots pass through every enemy. | Breaker Shots | 1 | 40 | Shots pass through every enemy, break armour in one hit and get past shields. |
| Wide Shot | 10 s | Two extra side shots from your lead weapon. | Wider Shot | 2 | 80 | Four extra side shots from your lead weapon, and two from your bobbin. |
| Invincible | 6 s | Nothing can hurt you. | Unstoppable | 3 | 150 | Nothing can hurt you. Every shot that hits you turns into a coin and charges your special. |
| Slow Motion | 6 s | Enemies and their shots move at half speed. | Freeze | 1 | 45 | Enemies and their shots freeze for 2 seconds, then move at half speed for 6 more. |
| Shield +1 | instant | Restores one shield. | Shield +2 | 1 | 30 | Restores two shields. Any left over puts up a pad that blocks one hit. |
| Guided Shots | 10 s | Shots curve toward the nearest enemy. | Seeker Shots | 2 | 90 | Every shot locks on to the nearest enemy and chases it down, even one behind you. |
| Bobbin Drone | 15 s | A drone flies beside you and fires with you. | Twin Drones | 2 | 100 | Two drones, one on each side, fly with you. Their shots curve toward enemies. |
| Bomb | instant | Adds one bomb to your stock. | Grand Unravel | 3 | 170 | Every bomb you use hits twice as hard, does more to a boss, and turns every shot it clears into a coin. |
| Twin Ship | instant | A second ship flies and fires beside you until it is hit. | Triple Ship | 3 | 220 | Two extra ships fly and fire beside you. Each hit costs one of them. |
| Split Thread | 10 s | Your shots split in two the first time they hit a moth. | Triple Split | 1 | 35 | Your shots split into three the first time they hit a moth. |
| Mirror | 10 s | A second set of shots fires from the top of the cloth, downward. |  |  |  |  |
| Recharge | instant | Fills your special. |  |  |  |  |
| Hot Streak | 12 s | Your fire rate climbs for as long as you are not hit. A hit sets it back. | Blazing Streak | 2 | 70 | Your fire rate climbs twice as fast, and a hit only takes half of it away. |
| Tack Trap | 12 s | Moths you destroy leave a pin behind that shoots for a few seconds. |  |  |  |  |
| Fray Dust | 12 s | Everything you hit frays twice as fast: bosses break sooner and moths take more. | Fray Storm | 3 | 110 | Everything you hit frays three times as fast. |
| Tangled Spool | 10 s | Huge damage for 10 seconds, but you move at half speed. | Wound Spool | 3 | 120 | Even more damage for 12 seconds, and you move at two thirds speed. |


Upgrades are on the Perks tab of the hideout. Row 1 is open from the start; each later row opens once any two from the row before are owned.
## Perks (gems, permanent; each row unlocks left to right)
Perks come in 3 tiers: First pattern, Second pattern, Third pattern. The second tier opens once 6 perks of the first are owned, the third once 5 of the second are owned.

| Tier | Row | Perk | Gems | Effect |
|---|---|---|---|---|
| First pattern | Ship | Recovery | 30 | Stay invincible 50% longer after taking a hit. |
| First pattern | Ship | Speed Boost | 45 | +10% speed on every ship. |
| First pattern | Ship | Combo Keeper | 60 | Your combo lasts twice as long before it resets. |
| First pattern | Senses | Coin Magnet | 30 | Pick up coins from 50% farther away. |
| First pattern | Senses | Dive Warning | 45 | A faint warning line appears before every dive attack. |
| First pattern | Senses | Blueprint Finder | 60 | Blueprints drop twice as often. |
| First pattern | Wallet | Bigger Slots | 40 | Each item slot holds two of the same item. |
| First pattern | Wallet | Discount | 55 | 10% off every item. |
| First pattern | Survival | Extra Life | 50 | Start every run with one more life. |
| First pattern | Survival | Shield Repair | 90 | Restore 1 shield at the start of every stage. |
| First pattern | Survival | Second Chance | 140 | Once per run, survive the hit that would end it and keep flying with 1 shield. |
| First pattern | Arsenal | Head Start | 40 | Start every run with a one-hit shield already up. |
| First pattern | Arsenal | Overtime | 60 | Power-ups last 30% longer. |
| First pattern | Arsenal | Bargain | 80 | Weapon levels and ship upgrades cost 15% less. |
| Second pattern | Kit | Spare Bomb | 120 | Carry one more bomb. |
| Second pattern | Kit | Warm Bobbin | 170 | Your bobbin fires at 75% strength instead of 60%. |
| Second pattern | Kit | Half Spool | 240 | Your special starts every run half full. |
| Second pattern | Kit | Bomb Belt | 330 | Carry one more bomb, on top of Spare Bomb. |
| Second pattern | Finds | First Pick | 140 | Start every run by choosing one of three finds. |
| Second pattern | Finds | Second Look | 200 | Once per run, throw back the three finds on offer and draw three new ones. |
| Second pattern | Finds | Heirloom Hook | 280 | Wear one more heirloom. |
| Second pattern | Finds | Slow Fray | 380 | A boss stays broken 25% longer once its fray meter fills. |
| Third pattern | Purse | Coin Sense | 400 | Every coin you earn is worth 10% more. |
| Third pattern | Purse | Gem Finder | 520 | Bosses drop 20% more gems. |
| Third pattern | Purse | Bargain II | 680 | Weapon levels and ship upgrades cost another 10% less. |
| Third pattern | Nerve | Spare Life II | 460 | Start every run with one more life, on top of Extra Life. |
| Third pattern | Nerve | Fresh Start | 600 | Restore 1 shield at the start of every wave. |
| Third pattern | Nerve | Last Light | 780 | A second Second Chance each run: survive a killing hit again, with 2 shields. |
| Third pattern | Nerve | Quick Step | 1000 | Dashes come back 15% sooner. |

## Finds (found in a run, last for that run)
A find is offered by elite moths (40% base chance) and as a choice of 3 after every boss. 30 finds in 6 families; rarity weights Common 50, Uncommon 33, Rare 17. Finds you already hold in a family are 1.6 times as likely to be offered again, so families build up. Owning 2 or 4 finds of one family adds a bonus.

| Family | Finds | With 2 owned | With 4 owned |
|---|---|---|---|
| Guard | 5 | Safe 20% longer after a hit | One more shield, and a ring of needles when hit |
| Purse | 5 | Coins worth 10% more | Bosses drop 2 more gems, and moths drop gems more often |
| Point | 5 | 6% more damage | Bosses take 10% more damage and fray 25% faster |
| Pace | 5 | 5% more fire rate | Faster ship, dashes back 15% sooner |
| Graze | 5 | Special fills 10% faster | Bombs hit 25% harder, and every near miss gives a coin |
| Fortune | 5 | Drops 10% more common | Power-ups drop 30% more often and last 15% longer |

| Find | Family | Rarity | Effect |
|---|---|---|---|
| Darning Egg | Guard | Common | +1 shield. |
| Padded Cuff | Guard | Common | After a hit you stay safe 40% longer. |
| Felt Lining | Guard | Common | Every 30 kills, restore one shield. |
| Mending Thread | Guard | Uncommon | Restore one shield at the start of every wave. |
| Thimble of Thorns | Guard | Rare | Every hit you take fires a ring of needles. |
| Lucky Selvedge | Purse | Common | Coins picked up near the edges of the screen are worth double. |
| Coin Purse | Purse | Common | Coins are worth 15% more. |
| Gem Needle | Purse | Common | Moths drop gems 25% more often. |
| Moth-Eaten Map | Purse | Uncommon | Moths in bonus waves drop double coins. |
| Golden Thimble | Purse | Rare | Bosses drop 3 more gems and 40% more coins. |
| Sharpened Tip | Point | Common | +10% damage. |
| Heavy Bead | Point | Common | Bosses take 15% more damage. |
| Wound Bobbin | Point | Common | Your bobbin hits 20% harder. |
| Fraying Thread | Point | Uncommon | Boss fray meters fill 25% faster. |
| Twin Needle | Point | Rare | +20% damage and +10% fire rate. |
| Quick Spool | Pace | Common | +8% fire rate. |
| Light Thread | Pace | Common | +10% ship speed. |
| Nimble Heel | Pace | Uncommon | Dashes come back 20% sooner. |
| Hourglass Sand | Pace | Uncommon | Slow time lasts 40% longer. |
| Clockwork Bobbin | Pace | Rare | +25% fire rate and +12% ship speed. |
| Pin Cushion | Graze | Common | Every near miss gives 1 coin. |
| Fine Thread | Graze | Common | Your special fills 20% faster. |
| Static Cling | Graze | Uncommon | Every kill adds 2% to your special. |
| Spare Knot | Graze | Uncommon | Every stage starts with one more bomb. |
| Knotted Fuse | Graze | Rare | Bombs hit 50% harder, and every third bomb is free. |
| Lucky Button | Fortune | Common | Drops of every kind are 20% more common. |
| Magnet Needle | Fortune | Common | Pickups are drawn in from further away. |
| Long Spool | Fortune | Uncommon | Power-ups last 25% longer. |
| Bright Ribbon | Fortune | Uncommon | Power-ups drop 40% more often. |
| Collector's Tin | Fortune | Uncommon | Elite moths always drop a find. |

## Heirlooms (bought once, worn between runs)
Wear two at a time (three with the Heirloom Hook perk). Each gives something and takes something away. One built for a weapon or ship does nothing in another slot.

| Heirloom | Price | For | Effect |
|---|---|---|---|
| Grandmother's Shears | 2,400 coins | any | Bombs hit twice as hard, but you carry one bomb fewer. |
| Lead Weights | 1,800 coins | any | +20% damage, but the ship is 12% slower. |
| Silk Slippers | 1,800 coins | any | +20% ship speed, but 10% less damage. |
| Pincushion Pendant | 3,000 coins | any | +1 shield, but you fire 15% slower. |
| Bobbin Case | 2,200 coins | any | Your bobbin hits 35% harder, but your lead weapon 8% less. |
| Moth Jar | 2,800 coins | any | Elite moths always drop a find, but other drops are 15% rarer. |
| Tailor's Dummy | 3,200 coins | any | Every stage starts with one more bomb, but coins are worth 20% less. |
| Chalk Line | 40 gems | Single Stitch | Built for the Single Stitch. As your lead: +35% damage, but 15% slower fire. |
| Chain Link | 40 gems | Chain Stitch | Built for the Chain Stitch. As your lead: +25% fire rate, but 10% less damage. |
| Captain's Thimble | 45 gems | Sail | Built for the Sail. 30% faster, but one less shield. |
| Glass Eye | 45 gems | Beading | Built for Beading. +30% damage, but you are safe 30% less time after a hit. |
| Dancing Shoe | 40 gems | Between | Built for Between. Dashes come back 35% sooner, but 10% less damage. |

### Keepsakes
A keepsake is an heirloom a boss drops: a 25% chance on Normal, and certain the first time you beat that boss on Hard or above.

| Keepsake | Dropped by | Effect |
|---|---|---|
| Lappet's Spangle | The Great Lappet | +10% fire rate. |
| Tinea's Silk Net | Mother Tinea | Pickups are drawn in from further, and coins are worth 10% more. |
| Wick Stub | The Great Wick | Bombs hit 50% harder. |
| Atlas's Map Pin | The Atlas | Your special fills 25% faster. |
| Unraveller's Loose End | The Unraveller | Boss fray meters fill 30% faster. |
| Beetle's Plate | The Carpet Beetle | Blocks the first hit of every wave. |
| Empress's Cocoon Silk | The Silk Empress | +1 shield. |
| The King's Jewel | The Moth King | +10% damage, and power-ups drop 20% more often. |

## The Exchange
- Buying gems costs coins. The first gem costs 150 coins; each gem bought raises the price 3% for the next.
- Selling gems pays coins. The first gem pays 40 coins; each gem sold lowers the next payout 3%.
- Both prices recover by 1 gem per minute of play and reset fully on a new calendar day.
- One trade moves at most 500 gems.

| Gems | Buy (coins) | Sell (coins) |
|---|---|---|
| 1 | 150 | 40 |
| 10 | 1,720 | 350 |
| 25 | 5,469 | 711 |
| 50 | 16,920 | 1,043 |
| 100 | 91,093 | 1,270 |

Quotes above are the first trade of a day (no earlier trades to raise the price).

## The Fray dial
A 0 to 20 dial on top of any difficulty mode. Each step makes moths and bosses 4.5% tougher, 1.2% faster and fire 2.5% more often, and pays 10% more coins and gems. Nine twists switch on at fixed steps and stay on above them.

| Step | Enemy health | Speed | Fire rate | Coins and gems | New at this step |
|---|---|---|---|---|---|
| 0 | +0% | +0% | +0% | +0% |  |
| 3 | +13.5% | +3.6% | +7.5% | +30% | **Elites**: An elite moth in every wave. |
| 4 | +18% | +4.8% | +10% | +40% | **Quick dives**: Dives start sooner. |
| 5 | +22.5% | +6% | +12.5% | +50% | **Fewer power-ups**: Power-ups drop less often. |
| 6 | +27% | +7.2% | +15% | +60% | **Thin shields**: Shield pickups give less. From step 14 they give nothing while you have two or more. |
| 8 | +36% | +9.6% | +20% | +80% | **Armoured bosses**: Bosses start with part of their fray meter armoured. |
| 10 | +45% | +12% | +25% | +100% | **Short breaks**: A broken boss mends sooner. |
| 12 | +54% | +14.4% | +30% | +120% | **Short combos**: Your combo runs out sooner. |
| 15 | +67.5% | +18% | +37.5% | +150% |  |
| 16 | +72% | +19.2% | +40% | +160% | **No mending**: Shield Repair and Fresh Start stop working. |
| 18 | +81% | +21.6% | +45% | +180% | **One life fewer**: Start with one life less. |
| 20 | +90% | +24% | +50% | +200% |  |

## The bomb
You carry a stock of bombs: one to start, up to 3, and one more at the start of every stage. A bomb is edge-triggered (B or V on a keyboard, the Bomb button on a phone). It does five things at once:
- clears every enemy shot, net and hazard on screen (not burning patches) and gives a short 1.5 s of invincibility;
- hits every enemy for 3 x (1 + 20% per stage) damage, ignoring the bonus wave figure;
- hits a boss for 6% of its health and fills its fray meter by 50%;
- last-second save: a bomb pressed within 0.15 s of a hit cancels that hit;
- the Bomb power-up adds one to the stock (coins instead when the stock is full), and its upgraded form, **Grand Unravel**, hits twice as hard, does 9% to a boss, fills the fray 70% and turns every cleared shot into a coin.

Things that change bombs:
- Perk: Spare Bomb (120 gems): Carry one more bomb.
- Perk: Bomb Belt (330 gems): Carry one more bomb, on top of Spare Bomb.
- Spare Knot (find): Every stage starts with one more bomb.
- Knotted Fuse (find): Bombs hit 50% harder, and every third bomb is free.
- Grandmother's Shears (heirloom): Bombs hit twice as hard, but you carry one bomb fewer.
- Tailor's Dummy (heirloom): Every stage starts with one more bomb, but coins are worth 20% less.
- Wick Stub (keepsake): Bombs hit 50% harder.

## Wave parts
A wave is assembled from parts drawn from a shuffled deck for each run: a formation, an entry, twists, and a dive mix. The third wave of every stage shows a preview of that stage's boss attacks. Gentle parts are used early; demanding ones come in with the stages.

| Formation | Kind |
|---|---|
| Grid | gentle |
| V | gentle |
| Chevron | gentle |
| Two columns | gentle |
| Diamond | demanding |
| Ring | demanding |
| Spiral | demanding |
| Stagger | gentle |
| Wall with a gap | demanding |
| Split wings | demanding |
| Arc | demanding |
| Loose cloud | demanding |

| Entry | Kind | Seconds on the path |
|---|---|---|
| Swoop | gentle | 1.5 |
| Loops | demanding | 1.9 |
| Figure eight | demanding | 3.2 |
| Top drop | gentle | 1.1 |
| Spiral | demanding | 3 |
| Crossing streams | gentle | 1.8 |
| Pincer | demanding | 1.7 |
| Slow march | gentle | 3.4 |

| Dive group | Weight |
|---|---|
| single | x1 |
| group | x1.9 |
| pair | x1.5 |
| trio | x2 |
| sweep | x2 |
| kami | x2.2 |

| Twist | From stage | Never with | What the player is told |
|---|---|---|---|
| Elite moth | 1 |  | A gold-marked moth is tougher. It drops a prize. |
| Convoy | 2 | Burning thread | A convoy crosses the cloth. Break it. |
| Shielded front | 2 |  | The front row holds shields. Hit from an angle. |
| Reinforcements | 2 | Fast entry | More moths arrive halfway. |
| Burning thread | 1 | Convoy | Clear it before the thread burns through. |
| Captive ship | 1 |  | A captive ship hangs from a spinner. Free it. |
| Splitting moth | 1 |  | Marked moths split when they die. |
| Fast entry | 1 | Reinforcements | They come in fast. |
| Dim cloth | 2 |  | The lights are low. Your own light shows the way. |
| Weaving shots | 2 |  | Their shots weave from side to side. |

| Boss preview | Shown before |
|---|---|
| Spreads | The Great Lappet fires spreads like these. |
| Nets | Mother Tinea sends nets like these. Find the gap. |
| Falling coals | The Great Wick drops coals like these. |
| Aimed strikes | The Atlas aims at you like this. |
| Glare | The Unraveller floods columns with light like this. |
| Column strikes | The Carpet Beetle strikes columns like this. |
| Web lines | The Silk Empress strings lines like this. Dash through them. |
| Rings | The Moth King fires rings like this. |

Bonus waves: 40 moths, 100 points each, 2400 points and 3 gems for all of them.

| Bonus kind | Rule |
|---|---|
| trace | They never shoot back. Get them all. |
| gold | Shoot only the gold moths. |
| thread | Catch the falling thread. Do not shoot. |

Figures: the wave, the figure eight, the spiral, the rosette, the heart, the star, the ring, the clover, the trefoil, the lissajous, the three-knot, the upright eight.

## Blueprints
| Blueprint | Unlocks | Dropped by |
|---|---|---|
| Spread Stitch blueprint | the Spread Stitch weapon | Mother Tinea |
| Darner blueprint | the Darner ship | Mother Tinea |
| Chain Stitch blueprint | the Chain Stitch weapon | The Atlas |
| Chenille blueprint | the Chenille ship | The Atlas |
| Beading blueprint | the Beading ship | The Unraveller |
| Wire Laser blueprint | the Wire Laser weapon | The Unraveller |
| Cross Stitch blueprint | the Cross Stitch weapon | The Carpet Beetle |
| Quilter blueprint | the Quilter ship | The Carpet Beetle |
| Satin Stitch blueprint | the Satin Stitch weapon | The Silk Empress |
| Embroidery blueprint | the Embroidery ship | The Silk Empress |
| Tapestry blueprint | the Tapestry ship | The Moth King |
| Bobbin Drone blueprint | the Bobbin Drone item | any enemy (rare drop) |
| Knot Bomb blueprint | the Knot Bomb weapon | any enemy (rare drop) |
| Sail blueprint | the Sail ship | any enemy (rare drop) |
| Level IV blueprint | level IV of the Damage and Fire rate upgrades | The Great Wick, or any enemy (rare drop) |
| Brass Button blueprint | the Brass Button item | The Great Lappet, or any enemy (rare drop) |
| Pinking Shears blueprint | the Pinking Shears item | any enemy (rare drop) |
| Lazy Daisy blueprint | the Lazy Daisy weapon | The Great Lappet |
| Feather Stitch blueprint | the Feather Stitch weapon | The Great Wick |
| Blanket Stitch blueprint | the Blanket Stitch weapon | any enemy (rare drop) |
| Tacking Pins blueprint | the Tacking Pins weapon | The Moth King, or any enemy (rare drop) |
