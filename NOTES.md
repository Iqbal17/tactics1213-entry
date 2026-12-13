# Decision record — turn-based tactics entry

Competition: "Make the best turn-based tactics game"
(`best-turn-based-tactics-game-20261213-1600`, $100, 24h window).
Judging: an AI judge compares entries pairwise from screenshots plus an
outline of the source, so the game must *read* as tactics at a glance —
grid, move/attack ranges, turn order, an enemy force, a map that ends —
and the source outline must show real systems (pathfinding, AI, terrain),
not a reskin.

## Candidate concepts

### 1. Emberbanner — squad tactics on a burning-vale grid (chosen)
Four named heroes (Knight, Ranger, Pyromancer, Cleric) on an 8×8 board
with forest cover, rivers, hills and rocks; three hand-built missions of
escalating difficulty ending in a Warlord boss; enemy AI that pathfinds,
focuses the weakest hero in reach, and uses its own abilities.

Pros:
- Instantly legible in a screenshot: highlighted move tiles, red attack
  tiles, HP bars, initiative rail, mission objective banner.
- Four classes give real decisions every turn (shield timing, AoE
  placement, heal-or-hit) without a tutorial wall.
- Terrain is mechanical, not decoration: forest = cover + slow, hill =
  +damage, river/rock = blocked lanes that shape the fight.
- Small enough to finish polished in one session; all CSS/SVG art, no
  assets to license or load.

Cons:
- Familiar genre shape; must win on polish, clarity and density of
  systems rather than novelty of premise.
- Enemy AI needs care to feel threatening but fair (no focus-fire
  one-shots on turn 1).

### 2. Clockwork Chess-Duel — 1v1 duels on a shrinking board
Two champions draft abilities between rounds; the board shrinks each
round, forcing contact.

Pros: very original silhouette, dramatic screenshots, tiny scope.
Cons: reads as a board-game duel, not a tactics game — no squad, no
turn order to speak of, thin enemy force; risky against the brief's
explicit checklist ("units with moves and ranges, a turn order, and an
enemy force to defeat").

### 3. Starfall Command — sci-fi cover shooter tactics
Overwatch, suppression and destructible cover on a spaceship deck.

Pros: cover/overwatch is a beloved tactics loop; strong visual identity.
Cons: overwatch reactions complicate the turn flow and the AI a lot;
sci-fi gun lines are harder to make readable than melee/range tiles;
more systems than the window allows to polish.

### 4. Rootbound — plants vs. blight, growth as movement
Units grow roots to move and spread spores; the map itself changes.

Pros: genuinely fresh mechanic, pretty screenshots.
Cons: unproven readability — a judge may not parse growth-as-movement
from stills; balance risk; terrain mutation complicates pathfinding.

## Decision

**Emberbanner** (candidate 1). The brief rewards a complete, readable,
original tactics game; candidate 1 is the only one that hits every
checklist item — grid, move + attack ranges, turn order, enemy force,
finite maps — while leaving room for the polish that pairwise judging
actually rewards: damage numbers, forecast panel, combat log, animated
enemy phase, three missions, win/lose screens, keyboard + mouse.

Originality: all names, classes, missions, art (CSS/SVG) and sounds
(WebAudio oscillators) are invented for this entry. No commercial game's
names, characters, art or levels are used.

## Design pillars

1. **Every tile tells the truth** — blue = can move, red = can hit,
   green = can heal, icons on terrain explain themselves in the legend.
2. **Four heroes, four verbs** — hold (Knight shield), snipe (Ranger),
   burn an area (Pyromancer), sustain (Cleric).
3. **The enemy plays** — BFS pathfinding around rivers, target selection
   by expected damage, Hexers splash clustered heroes, the Warlord
   enrages below half HP.
4. **Short, finite, escalating** — 3 missions, each ends in victory or
   defeat; campaign progress unlocks the next.
