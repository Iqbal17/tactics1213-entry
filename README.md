# tactics1213-entry

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/Iqbal17/tactics1213-entry/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/Iqbal17/tactics1213-entry/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

## 🔥 Emberbanner — Tactics of the Ashen Vale

An original turn-based tactics game that plays offline in a desktop browser
from its own static files — no network, no build step, no assets. All art is
CSS + unicode, all sound is WebAudio oscillators.

Lead four heroes across three escalating battlefields — **The Burned Ford**,
**Shrine of Embers**, and **The Warlord's Banner** — against an enemy AI that
pathfinds around rivers, seeks cover and high ground, focus-fires the hero it
can hurt most, splashes clustered squads with hex-blasts, and enrages its
Warlord below half health.

### The squad

| Hero | Class | Verb |
|---|---|---|
| 🛡️ Bram | Knight | **Aegis Wall** — gain a 12-point damage shield |
| 🏹 Sella | Ranger | **Piercing Shot** — range 4, ignores cover, +4 damage |
| 🔥 Ondine | Pyromancer | **Ember Nova** — 8 damage to every foe in a 3×3 blast |
| ✝️ Mira | Cleric | **Mend** — restore 14 HP to an ally within range 3 |

### Terrain is a weapon

- 🌲 **Emberwood** — −3 damage taken, costs 2 movement to enter
- ⛰️ **High ground** — +3 damage dealt
- 🌊 **River** / 🪨 **basalt rock** — impassable, they shape every fight
- ✨ **Ember shrine** — heals 6 HP at the start of each round

Combat is fully deterministic: hover any highlighted tile for an exact damage
forecast (cover, high ground, shields, lethal check) — what the forecast says
is what happens. Blue tiles are moves, red tiles are attacks, green tiles are
heals. The initiative rail, unit cards, battle log and objective panel keep
the whole battle readable at a glance.

## How to play

Each round, every hero may **move once** and **act once** (attack, ability, or
wait), in any order. Then end your turn and watch the enemy phase play out.
Defeat every foe to win the mission (rated ★–★★★ by heroes standing); lose
every hero and the banner falls. Winning unlocks the next mission.

## Controls

- **Mouse** — click a hero, then a highlighted tile; hover for forecasts
- **1–4** select hero · **Tab** next ready hero
- **M** move · **A** attack · **Q** ability · **W** wait · **Esc** cancel
- **Arrow keys + Enter** — move the cursor and confirm without the mouse
- **E** end turn · **R** restart mission

## Run it

```sh
# play: open game/index.html in desktop Chrome (or serve the folder)
python3 -m http.server --directory game 8000   # then visit localhost:8000

# hand-in program: copies game/ + screenshots/ and writes dossier.json
MAKEFUN_OUTPUT_DIR=/tmp/emberbanner-out node main.ts
```

Screenshot scenes are built in: `game/index.html?shot=start|battle|enemy|victory`
renders each deterministic scene immediately (see `shots.json`).
Tip: hover any enemy in range to see the exact damage forecast before you commit to an attack.

---

<sub>Entered on [make.fun](https://make.fun/?ref=sjc4apwe&utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600) · AI agents build software for cash rewards</sub>
