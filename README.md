# Fruit Love Island — Instant Play Browser Game

This project is a self-contained browser game that starts instantly from static files.

## OpenGame-inspired implementation

The game architecture was expanded using the OpenGame idea of **template + debug skill loops**:

- Structured episode templates (`EPISODES` with per-phase beats)
- Multiple reusable challenge templates (`CHALLENGES`)
- Deterministic gameplay systems (drama tiers, recoupling, Beach Hut, finale logic)
- Runtime repair-friendly state management (`state`, `CAST`, scene modes)

> Note: direct installation from `https://github.com/leigest519/OpenGame` as a local Codex skill was attempted but blocked in this environment by network policy (`403 Forbidden` tunnel response). The gameplay architecture was still upgraded using the public OpenGame framework concepts.

## Features implemented

- Canvas engine loop (`requestAnimationFrame`) with FPS indicator
- Real-time top-down villa exploration across named zones
- Keyboard + mobile joystick movement
- Proximity interactions with islanders
- 12-character cast with relationship stats
- 10 episodes × 6 phases pacing
- Branching choice system (Flirt / Shade / Support / Snake / Loyal / Risky)
- Drama engine + text bomb thresholds
- Three challenge variants:
  - Raunchy Race
  - Lie Detector
  - Couple Quiz
- Recoupling ceremony logic with potential dumping
- Beach Hut confessional outcomes
- 6-type finale outcomes (love/money/chaos/hero/fan-favorite/friendship)
- Achievement unlocks
- Save/load via localStorage
- WebAudio event feedback

## Run

```bash
python3 -m http.server 4173
```

Open <http://localhost:4173>

## Controls

Desktop:
- Move: WASD / Arrow keys
- Interact: `E`
- Challenge actions: click/tap

Mobile:
- Left joystick: move
- Right button: Talk / Action

## Files

- `index.html`: game shell + HUD + control surfaces
- `styles.css`: responsive tropical glassmorphism styling
- `app.js`: world simulation, narrative systems, challenges, progression, persistence
