# PicoSpace Gallery

A WebXR spatial gallery — six composite procedural sculptures on pedestals in
a circular, colonnaded room — built for the **PICO Space Program (Build with
AI)**. Point a controller ray (or the mouse) at a sculpture to hover it, pull
the trigger (or click) to select it: it scales up with damped motion, its
focus ring fades in, and a spatial info panel glides over to tell its story.
Thumbstick / Q-E snap-turn (30°) provides comfort locomotion. A guided tour
(T), favourites (F, persisted), geometry filter + sorting, related-exhibit
suggestions, visited tracking, reduced-motion (R), en/vi HUD strings and
shareable deep links (`?exhibit=torus&tour=1`) round out the gallery —
all pure-core logic under `src/core/`, unit-tested in Node.

## PICO track status — read this first (no fake claims)

- **This repo is a WebXR prototype + Unity port scaffold. It is not a native
  PICO build.** The PICO team rejected the web app for the SDK track: the
  tracks are **PICO Spatial SDK (Kotlin)** or **Unity (PICO Unity
  Integration SDK)**, and a browser app imports neither.
- The native build is blocked on the Linux VM this was developed on: the
  official Spatial SDK toolchain supports **macOS/Windows only**
  (`primer-cli`: "Unsupported operating system: linux"). Full evidence,
  SDK versions verified from official docs, and the remedy steps are in
  [`PICO-SDK-RESEARCH.md`](PICO-SDK-RESEARCH.md). No fake `PicoSDK` import
  was added to pass screening.
- What this repo does provide for the native tracks:
  - a **shared exhibit catalogue** (`catalogue/exhibits.json`, schema v1)
    that maps 1:1 to Unity prefabs and to Spatial SDK ECS entities;
  - a **`unity/` port scaffold** — C# mirrors of the catalogue loader,
    layout math, selection state machine, quality governor, spawner, info
    panel and snap-turn rig. **Labelled scaffold: not compiled in Unity,
    not run on a headset/emulator, no PICO SDK referenced.** See
    [`unity/README.md`](unity/README.md) for the steps to make it a real
    build on a Windows/macOS host.
- The WebXR build itself runs on PICO headsets through the PICO Browser
  (HTTPS + ENTER VR) and on any desktop browser. It has **not** been
  verified on a physical PICO headset in this environment.

## Architecture

Monolith split into a pure, unit-tested core and thin rendering/input
shells. Full design, diagram, data flow and port mapping:
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

```
src/main.js                  composition root, frame loop, governor wiring
src/quality.js               adaptive quality governor (pure, tested)
src/core/catalogueData.js    exhibit catalogue — single source of truth
src/core/catalogue.js        schema validation + JSON export (pure, tested)
src/core/stateMachine.js     selection state machine (pure, tested)
src/core/layout.js           ring layout, snap turn, damping (pure, tested)
src/core/perfBudget.js       segment counts, draw/triangle estimate (pure)
src/core/interaction.js      controller rays + reticles, thumbstick, desktop
src/scene/environment.js     reflective floor, colonnade, light strips, dust
src/scene/exhibits.js        composite sculptures, damped selection visuals
src/scene/lighting.js        PMREM IBL + three-point rig, one shadow light
src/scene/textures.js        procedural canvas textures (no external assets)
src/ui/hud.js                DOM HUD (desktop)
src/ui/infoPanel.js          spatial 3D info panel (canvas texture)
catalogue/exhibits.json      generated catalogue — do not hand-edit
unity/                       Unity port scaffold (uncompiled, labelled)
tests/                       node:test suite over the pure core
```

Each exhibit is a multi-part build driven by its catalogue `composition`:
core sculpture + glowing inner core + tilted halo + instanced satellite belt
+ instanced shard crown, on a three-part pedestal with per-exhibit accent
ring, floor glow and focus ring. Materials are PBR (`MeshPhysicalMaterial`,
clearcoat, per-exhibit roughness/metalness) lit by PMREM image-based
lighting plus a three-point rig.

## Performance budget

Geometry-math estimate from `src/core/perfBudget.js` (same segment counts
the builders use; pinned by a unit test — **not** a headset profiler
measurement):

| Metric | Estimate | Ceiling |
| --- | ---: | ---: |
| Draw calls | **82** | ≤ 110 |
| Triangles | **53,072** | ≤ 90,000 |
| Shadow casters | 24 (1 shadow light) | ≤ 30 |

An adaptive quality governor watches real frame times (45-frame windows,
hysteresis, spike clamping) and steps through ultra → high → balanced →
performance tiers, trading pixel ratio, bloom, dust particles, shadow
resolution, accent lights and XR framebuffer scale/foveation before frame
rate. XR sessions start at `high`; desktop at `ultra`.

## Run it

Desktop (no headset):

```bash
npm install
npm run dev        # drag to look, WASD move, click select, Q/E snap-turn, Tab cycle
```

PICO headset (WebXR): `npm run build`, serve `dist/` over HTTPS, open it in
the PICO Browser, tap **ENTER VR**.

## Verify (actually run in this environment)

```bash
npm test                 # 41 node:test tests: state machine, governor,
                         # layout math, catalogue schema + JSON sync, perf budget
npm run build            # Vite production build -> dist/
npm run verify           # modules, WebXR wiring, catalogue sync, perf gate,
                         # Unity scaffold labels, dist output
npm run export:catalogue # regenerate catalogue JSON after data edits
```

Latest run (Linux VM, Node 24, no headset): **tests 41/41 pass, build
passes, verify passes** (82 draw calls / 53,072 triangles estimated).
Not verified: in-headset rendering, Unity compilation, Spatial SDK build —
each needs the hardware/supported host named above.

## Stack

- [Three.js](https://threejs.org/) 0.180.0 — scene, WebXR, post chain
  (desktop bloom + SMAA; XR renders direct to the compositor)
- [Vite](https://vite.dev/) 7.2.2 — dev server + production build
- Node.js 24, plain ES modules, `node:test` — no test framework dependency
- No external 3D assets: all geometry and textures are procedural. No
  Tripo asset, prize, credit or user metric is claimed anywhere in this repo.

## Next steps to a native PICO submission

1. On the Windows laptop: install the toolchain per
   [`PICO-SDK-RESEARCH.md`](PICO-SDK-RESEARCH.md) (Spatial SDK via
   `pico-cli`, stage template — or Unity + PICO Unity Integration SDK).
2. Port from the shared catalogue: Kotlin ECS entities per the
   `spatialSdk` mapping, or drop `unity/Assets/PicoSpace/` into a Unity
   project, import the SDK, author the six prefabs.
3. Build, verify on the PICO Emulator/headset, capture evidence, then
   submit that build — not this web prototype — to the SDK track.
