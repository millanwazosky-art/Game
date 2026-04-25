# Fruit Love Island (Browser Prototype)

A playable single-page prototype for **Fruit Love Island** implementing the core systems from the v2.0 GDD:

- 10-episode structure with 6 phases per episode.
- Villa zone exploration.
- Branching choice categories (Flirt, Shade, Support, Snake, Loyal).
- Relationship stats and drama thresholds.
- Bombshell events.
- Challenge phase simulation.
- Save/load via `localStorage`.

## Run locally

Because this repo is intentionally dependency-free, you can run it with any static server:

```bash
python3 -m http.server 4173
```

Then open: <http://localhost:4173>

## Controls

- Click a **choice** to impact stats and relationships.
- Click **Explore Villa Zones** chips to move around the island.
- Click **Advance Phase** to progress morning → challenge → afternoon → evening → ceremony → beach hut.
- Use **Save Season / Load Save** at the bottom.

## Notes

This is a foundation implementation intended to be extended with:

- Three.js/React Three Fiber 3D navigation.
- Cinematic camera system.
- Mini-game modules with bespoke mechanics.
- AI-generated dialogue service adapters.
