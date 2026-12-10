# Physics Model and Caveats

## Habitat parameters
- Radius `R = 2,000 m`; width `500 m`; circumference `2πR ≈ 12.57 km`.
- At the surface, a 1-g centrifugal acceleration requires `ω = sqrt(g/R) ≈ 0.0700 rad/s`, or one rotation in about **89.7 s**.
- In a uniformly rotating reference frame, a **co-rotating stationary** object's apparent centrifugal acceleration is `ω²r`, directed **away from the axis**.
- At height `h` toward the axis: `r = R − h`, so `a(h) = ω²(R − h)`.
- The axis has zero centrifugal acceleration, **not a guarantee of zero net acceleration for moving objects**.

## Current implementation
The prototype integrates height `h`, tangential velocity `vt`, and axial velocity `vz` with a fixed frame-step cap. It adds simplified radial/tangential velocity-dependent terms to illustrate non-intuitive trajectories.

**Important:** The current equations are a *toy approximation*, not a complete validated formulation of rotating coordinates. In particular, the Coriolis signs, curvilinear terms, and control forces should be checked against the inertial-frame equations before using the simulation for physical conclusions.

- Flight adds powered radial and horizontal acceleration plus artificial damping.
- Freefall adds apparent gravitational acceleration and simplified motion-dependent terms.
- Ground contact clamps height; building and side-wall collisions are not simulated.
- The side boundaries and spoke structures are rendered but are not physical obstacles.
- The center is modeled as a region near the axis, not a traversable zero-g interior.
- The central light is a visual fiction; no energy, heat or climate balance is simulated.

## Rendering
- Browser Canvas 2D software polygon projection; not Three.js or full WebGL 3D.
- The map is a schematic cross-sectional top-down view.
- No occlusion-correct clipping for complex overlapping geometry and no realistic lighting.
- Sector boundaries and assets are procedural placeholders.

## Next physics work
1. Define an inertial Cartesian state and a rotation transform explicitly.
2. Verify trajectories against analytic inertial motion and conservation laws.
3. Add robust ground contact and static-geometry collisions.
4. Expose debug visualizations for velocity, fictitious forces, and frame orientation.
5. Model atmospheric co-rotation explicitly if air resistance is introduced.
