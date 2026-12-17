# PicoSpace Gallery — system design

## What this is, honestly

A **WebXR prototype** of a spatial gallery (Three.js, runs in the PICO
Browser and on desktop), built around a **platform-neutral exhibit
catalogue** so the same content and logic port 1:1 to the two native PICO
tracks: **PICO Spatial SDK (Kotlin)** or **PICO Unity Integration SDK**.

It is **not** a native PICO build. The PICO team rejected the web app for
the SDK track (no PICO SDK imported), and the native build is blocked on
this Linux VM: the official Spatial SDK toolchain supports macOS/Windows
only. Evidence and remedy: [`../PICO-SDK-RESEARCH.md`](../PICO-SDK-RESEARCH.md).
The `unity/` folder is a **port scaffold** (C# mirrors of the logic below,
clearly labelled, not compiled in Unity, no SDK import faked).

## Architecture

```mermaid
flowchart TB
    subgraph data["Single source of truth"]
        CAT["src/core/catalogueData.js<br/>exhibits, materials, composition,<br/>unity prefab + spatialSdk mapping"]
        JSON["catalogue/exhibits.json<br/>(generated, test-enforced sync)"]
        CAT -->|"npm run export:catalogue"| JSON
        JSON --> UJSON["unity/.../Resources/exhibits.json"]
    end

    subgraph core["src/core — pure logic, Node-tested"]
        VAL["catalogue.js<br/>schema v1 validation"]
        SM["stateMachine.js<br/>selection state machine"]
        LAY["layout.js<br/>ring layout, snap turn, damping"]
        PERF["perfBudget.js<br/>segment counts, draw/tri estimate"]
        INT["interaction.js<br/>XR rays, thumbstick, desktop input"]
    end

    subgraph scene["src/scene — Three.js rendering"]
        ENV["environment.js<br/>floor, colonnade, strips, dust"]
        EXH["exhibits.js<br/>composite sculptures"]
        LGT["lighting.js<br/>PMREM IBL + 3-point + 1 shadow light"]
        TEX["textures.js<br/>procedural canvas textures"]
    end

    subgraph ui["src/ui"]
        HUD["hud.js<br/>DOM HUD (desktop)"]
        PANEL["infoPanel.js<br/>spatial 3D info panel"]
    end

    GOV["src/quality.js<br/>adaptive quality governor"]
    MAIN["src/main.js<br/>composition root / frame loop"]

    CAT --> VAL & EXH
    PERF --> EXH & ENV
    LAY --> EXH & PANEL & INT
    INT -->|"hover / confirm / clear / next"| SM
    SM -->|"state"| EXH & HUD & PANEL
    GOV -->|"tier: pixel ratio, bloom,<br/>particles, shadows, XR scale"| MAIN
    MAIN --> ENV & EXH & LGT & INT
    UJSON -.->|"future native build"| UNITY["unity/ scaffold<br/>ExhibitSpawner + prefabs"]
    CAT -.->|"spatialSdk block"| KOTLIN["future Spatial SDK port<br/>ExhibitEntity ECS"]
```

### Design rules

1. **Pure core, thin shell.** Catalogue, state machine, layout math, quality
   governor and perf model import neither DOM nor Three.js, so they run in
   `node:test` and port to C#/Kotlin by transcription (the Unity scaffold is
   exactly that transcription).
2. **Data drives art.** Every exhibit's geometry, PBR material, composition
   (halo, satellites, shards, inner core, spin, bob), pedestal heights and
   port mappings live in the catalogue. Adding an exhibit is a data change;
   the validator and perf budget gate it.
3. **One state machine owns selection.** Input (controller ray, mouse, Tab)
   only dispatches events; visuals only read state. States:
   `idle → hovering → selected-hovering → selected`, with `confirm` on empty
   space clearing. Hover never steals the info panel from the selection.
4. **Comfort first.** Snap turn (30°, thumbstick/Q/E) rotates the player rig;
   no smooth turning, no artificial acceleration. Desktop WASD is clamped
   inside the room.
5. **No fake claims.** XR status text reflects a real
   `navigator.xr.isSessionSupported('immersive-vr')` check; the Unity
   scaffold says on its face that it is uncompiled; perf numbers below are
   labelled estimates from geometry math, not GPU measurements.

## Data flow (one frame)

1. `interaction.update` raycasts both controllers (or the mouse), dispatches
   `hover(id|null)`; trigger/click dispatches `confirm`. Thumbstick past
   0.7 deflection snap-turns the rig (0.35 s cooldown).
2. Accepted transitions call `onSelectionState`: exhibits retarget their
   damped scale/emissive/focus-ring, the spatial panel glides to the focused
   exhibit and redraws its canvas texture, the DOM HUD mirrors the text.
3. `exhibits.update` / `environment.update` advance spin, bob, orbit, shard
   and dust animation with frame-rate-independent damping.
4. The governor consumes the frame duration; on a tier change it applies
   pixel ratio, bloom on/off, particle draw range, shadow map size, accent
   lights, and XR framebuffer scale/foveation for the next session.
5. Render: direct in XR (native compositor), EffectComposer
   (bloom + SMAA + OutputPass) on desktop.

## Performance budget

Estimate computed by `src/core/perfBudget.js` from the same segment counts
the scene builders use; a unit test pins the totals and fails if a change
blows the ceiling. **These are geometry-math estimates, not profiler
measurements on a headset.**

| Metric | Estimate | Budget ceiling |
| --- | ---: | ---: |
| Draw calls (whole room) | **82** | ≤ 110 |
| Triangles (whole room) | **53,072** | ≤ 90,000 |
| — environment | 16 calls / 11,108 tris | — |
| — per exhibit (×6) | 11 calls / 4,224–14,352 tris | — |
| Shadow casters (1 shadow light) | 24 | ≤ 30 |
| Dust particles (1 Points call) | 900 | tier-scaled |

How the budget is held:

- **Instancing** for every repeat: columns, caps, light strips, wall panels,
  per-exhibit satellites and shards each cost one draw call.
- **Shared geometries/materials** across exhibits; only core geometry and
  tinted materials are per-exhibit.
- **One shadow-casting light** (key); accent spots are shadowless.
- **No planar reflector.** The polished floor is clearcoat PBR + PMREM IBL +
  per-exhibit glow discs; a `Reflector` would re-draw the scene for one
  surface.
- **Adaptive governor** (below) trades pixel ratio / bloom / particles /
  shadow resolution before frame rate.

### Adaptive quality tiers

| Tier | Pixel ratio cap | XR framebuffer | Foveation | Shadow | Bloom | Dust |
| --- | ---: | ---: | ---: | ---: | --- | ---: |
| ultra | 2.0 | 1.2 | 0.20 | 2048 | on | 100% |
| high | 1.5 | 1.1 | 0.35 | 2048 | on | 70% |
| balanced | 1.25 | 1.0 | 0.50 | 1024 | off | 40% |
| performance | 1.0 | 0.9 | 0.70 | 1024 | off | 15% |

Governor policy: 45-frame windows; mean > 12.5 ms steps down immediately
(severe overload > 22.5 ms skips a tier); stepping up needs 3 consecutive
windows under 9.5 ms; 2 cooldown windows after any change; single-frame
spikes clamped to 50 ms. XR sessions start at `high` (standalone GPU),
desktop at `ultra`. All of this is unit-tested (`tests/quality.test.mjs`).

## PICO port path

### Shared catalogue → Unity prefabs (scaffold in `unity/`)

`catalogue/exhibits.json` (schema v1) is copied verbatim into
`unity/Assets/PicoSpace/Resources/`. Mapping is 1:1 and validator-enforced:

| Catalogue | Unity |
| --- | --- |
| `exhibits[].id` | `ExhibitInteractable.Id` |
| `exhibits[].unity.prefab` | `Resources/Prefabs/Exhibits/<Name>` (author in editor; procedural fallback until then) |
| `exhibits[].composition` | halo/satellites/shards/inner-core build + motion |
| `exhibits[].material` | URP Lit (smoothness = 1 − roughness, metallic, clearcoat) |
| `gallery.*` | `GalleryLayout.RingLayout` placement |

C# mirrors: `GallerySelection` (state machine), `GalleryLayout` (math),
`AdaptiveQualityGovernor` (tiers), `ExhibitSpawner`, `ExhibitInteractable`,
`InfoPanel`, `PlayerRig` (snap turn). They reference only stock
`UnityEngine` / `UnityEngine.XR` — the PICO Unity Integration SDK import is
a deliberate, documented step on a Windows/macOS host, **not** faked here.

### Shared catalogue → Spatial SDK ECS (Kotlin, future)

Each exhibit's `spatialSdk` block names the entity and components:

| Catalogue | Spatial SDK |
| --- | --- |
| `spatialSdk.entity = ExhibitEntity` | one ECS entity per exhibit |
| `Transform` | ring-layout pose (same math as `layout.js`) |
| `MeshRenderer` | core + halo + instanced satellites/shards |
| `ExhibitInteractable` | hover/select state (same machine, Kotlin port) |
| `AccentLight` | per-exhibit spot + accent ring emissive |
| info panel | Spatial UI panel (`PicoTheme`, no Material3) |

Host requirements and the exact remedy steps are in
[`../PICO-SDK-RESEARCH.md`](../PICO-SDK-RESEARCH.md): macOS/Windows,
Android Studio + PICO Spatial Plugin or `pico-cli`, stage template,
verify on the PICO Emulator.

## Module map

```
src/main.js                  composition root, frame loop, governor wiring
src/quality.js               adaptive quality governor + tier table (pure)
src/gallery.js               back-compat shim -> core/catalogueData.js
src/core/catalogueData.js    exhibit catalogue (source of truth, pure data)
src/core/catalogue.js        schema validation + JSON export (pure)
src/core/stateMachine.js     selection state machine (pure)
src/core/layout.js           ring layout / snap turn / damping (pure)
src/core/perfBudget.js       segment counts + draw/tri estimate (pure)
src/core/interaction.js      XR controller rays, thumbstick, desktop input
src/core/tour.js             guided tour state machine (pure)
src/core/favourites.js       favourites set + serialisation (pure)
src/core/history.js          visited history / unvisited check (pure)
src/core/filter.js           geometry/material filtering (pure)
src/core/sort.js             exhibit sorting (pure)
src/core/color.js            WCAG contrast helpers (pure)
src/core/settings.js         validated user settings (pure)
src/core/keyboard.js         shortcut table for input + HUD help (pure)
src/core/gesture.js          thumbstick hysteresis snap trigger (pure)
src/core/animation.js        bob/spin/pulse + reduced-motion scale (pure)
src/core/recommend.js        related exhibits by material similarity (pure)
src/core/i18n.js             en/vi HUD strings (pure)
src/core/deepLink.js         ?exhibit=&q=&tour=1 deep links (pure)
src/core/stats.js            session selections + dwell (pure)
src/core/easing.js                       pure logic, unit-tested
src/core/proximity.js                    pure logic, unit-tested
src/core/pagination.js                   pure logic, unit-tested
src/core/visitQueue.js                   pure logic, unit-tested
src/core/ratings.js                      pure logic, unit-tested
src/core/annotations.js                  pure logic, unit-tested
src/core/sessionTimer.js                 pure logic, unit-tested
src/core/compass.js                      pure logic, unit-tested
src/core/collision.js                    pure logic, unit-tested
src/core/waypoints.js                    pure logic, unit-tested
src/core/readability.js                  pure logic, unit-tested
src/core/haptics.js                      pure logic, unit-tested
src/core/audioCues.js                    pure logic, unit-tested
src/core/lightingPresets.js              pure logic, unit-tested
src/core/grouping.js                     pure logic, unit-tested
src/core/achievements.js                 pure logic, unit-tested
src/core/seededRandom.js                 pure logic, unit-tested
src/core/throttle.js                     pure logic, unit-tested
src/core/undoStack.js                    pure logic, unit-tested
src/core/shareText.js                    pure logic, unit-tested
src/core/fpsMonitor.js                   pure logic, unit-tested
src/scene/environment.js     room architecture, instancing, dust
src/scene/exhibits.js        composite sculptures, damped selection visuals
src/scene/lighting.js        PMREM IBL, three-point rig, shadow policy
src/scene/textures.js        procedural canvas textures
src/ui/hud.js                DOM HUD
src/ui/infoPanel.js          spatial 3D info panel (canvas texture)
catalogue/exhibits.json      generated catalogue (do not hand-edit)
unity/                       Unity port scaffold (uncompiled, labelled)
tests/*.test.mjs             node:test — 75 tests over the pure core
scripts/verify.mjs           post-build static verification
scripts/export-catalogue.mjs catalogue JSON generator
```

## Verification

```bash
npm test                 # node:test over pure core (state machine, governor,
                         # layout, catalogue schema + JSON sync, perf budget)
npm run build            # Vite production build -> dist/
npm run verify           # module/WebXR/catalogue/Unity-scaffold static checks
npm run export:catalogue # regenerate catalogue JSON after data edits
```

Not verified (stated plainly): in-headset rendering on a physical PICO
device, Unity compilation, Spatial SDK build. Those need the hardware /
supported host described above.
