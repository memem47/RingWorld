# RingWorld
A physics sandbox and exploration prototype set inside a rotating space colony.

## Play locally
Requirements: a modern desktop/mobile browser and a local HTTP server. No build step, npm or external assets are required.

```powershell
git clone https://github.com/memem47/RingWorld.git
cd RingWorld
python -m http.server 8000
```

Visit **http://localhost:8000**. On Windows you can also run `start.bat`.

## Controls
| Action | Input |
|---|---|
| Forward/backward | W / S |
| Turn | A / D |
| Look | Drag on canvas |
| Ascend/jump | Space |
| Descend | C |
| Speed boost | Shift |
| Brake | B |
| Touch | On-screen buttons |

Toggle **飛行 ON/OFF** to compare powered movement and simplified rotating-frame free fall. **中央へ移動** teleports near the axis; **地上に戻る** resets position. Use **全体図** for a ring overview. Sliders adjust simulated gravity and daylight.

## Prototype scope
- Ring radius: 2 km; circumference: ~12.6 km; width: 500 m.
- Six illustrative districts and procedural decorative buildings / trees.
- Artificial gravity varies with distance from the rotation axis.
- Experimental Coriolis / apparent-force approximation, flight mode, day/night lighting, map.

**Not a scientifically validated rigid-body simulator.** The rotating-frame integrator, simplified collision/contact, central hub, lighting, atmospheric assumptions, and geometry require further refinement. See [Physics assumptions](docs/PHYSICS.md).

## Project documents
- [Vision](docs/VISION.md)
- [Roadmap](docs/ROADMAP.md)
- [Physics model](docs/PHYSICS.md)

## License
No open-source license is granted at this time. Public source visibility does not itself grant reuse or redistribution rights.
