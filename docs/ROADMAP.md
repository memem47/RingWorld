# Development Roadmap

This is a **proposal**, not a claim that the listed systems are complete. Every phase should end with a playable experiment and a short evaluation of whether the mechanic is enjoyable.

| Phase | Focus | Acceptance criterion | Status |
|---|---|---|---|
| 01 | 3D representation of the ring colony | Recognizable inward-facing ring, map, districts | Prototype |
| 02 | Walking and camera control | Traverse curved ground and see the opposite side | Prototype (no collisions) |
| 03 | Artificial gravity, inertia, Coriolis | Measurable gravity variation and reproducible trajectories | Simplified prototype |
| 04 | Flight and microgravity access | Move from surface to central near-zero-g region | Prototype |
| 05 | Objects, throwing and collisions | Throw objects and compare trajectories with predictions | Planned |
| 06 | Buildings, forests, lakes and urban areas | Distinct traversable biomes with collision geometry | Decorative prototype |
| 07 | Artificial sun, day/night and weather | Controllable lighting and basic environmental simulation | Day/night prototype |
| 08 | Physics-led gameplay experiments | Three short scenarios that exploit rotation physics | Planned |
| 09 | Living, building and invention systems | A fun repeatable player-driven loop | Planned |
| 10 | Alternative worlds (Moon, exotic physics) | Pluggable environment settings and reusable simulator | Planned |

## Suggested milestones
### M0 — Reach a usable prototype (current)
- Browser startup, perspective and overview map.
- Flight and freefall toggle.
- Clear statement of approximations.

### M1 — Trustworthy movement
- Separate player input, inertial dynamics and rotating-frame transform.
- Add deterministic tests for apparent gravity and Coriolis direction.
- Implement ground and wall collisions.
- Fix center-of-ring behavior before claiming accurate zero-g.

### M2 — First actual game
- Throwable objects and checkpoints.
- Challenges: get from surface to hub, transport cargo, control a glider.
- Playtest: do players experiment without explicit quests?

### M3 — Habitat as a world
- Architecture, vegetation, light, weather, atmospheric and energy constraints.
- Navigation, streaming and performance work as needed.

### M4 — Generalized physics worlds
- Moon-like low gravity and customizable rotating habitats.
- Only then investigate exotic non-Newtonian mechanics.

## Decision gates
1. Is looking across the ring compelling beyond the first few minutes?
2. Does motion create meaningful decisions rather than just frustration?
3. Do players invent their own experiments?
4. Is the next layer of fidelity worth its implementation cost?
