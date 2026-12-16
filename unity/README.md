# Unity port scaffold — PicoSpace Gallery

> **Status: SCAFFOLD ONLY. This code has NOT been compiled in Unity, has NOT
> been run on a PICO headset or emulator, and does NOT import the PICO Unity
> Integration SDK.** It is a faithful C# mirror of the WebXR prototype's
> catalogue, layout math, selection state machine and quality governor, so
> the native port on a supported host (Windows/macOS — see
> `../PICO-SDK-RESEARCH.md`) starts from verified logic instead of a blank
> scene. Nothing in this folder satisfies the PICO Space Program SDK
> screening check by itself; only a real SDK build does.

## What's here

```
Assets/PicoSpace/
  Resources/exhibits.json          generated copy of ../../catalogue/exhibits.json
  Scripts/
    ExhibitCatalogue.cs            JSON schema classes + loader + validation
    GalleryLayout.cs               ring layout / snap-turn / damping math (mirror of src/core/layout.js)
    GallerySelection.cs            selection state machine (mirror of src/core/stateMachine.js)
    ExhibitInteractable.cs         per-exhibit hover/select visuals (damped scale/emissive/ring)
    ExhibitSpawner.cs              builds pedestals + composite sculptures from the catalogue
    InfoPanel.cs                   spatial info panel (world-space canvas)
    AdaptiveQualityGovernor.cs     frame-time quality tiers (mirror of src/quality.js)
    PlayerRig.cs                   snap-turn comfort locomotion + XR input polling
```

## Mapping contract (1:1 with the catalogue)

| Catalogue field | Unity target |
| --- | --- |
| `exhibits[].id` | `ExhibitInteractable.Id`, GameObject name |
| `exhibits[].unity.prefab` | prefab path under `Assets/PicoSpace/Resources/Prefabs/Exhibits/` (to be authored; spawner falls back to procedural build) |
| `exhibits[].geometry` | procedural core mesh built by `ExhibitSpawner` until a prefab/GLB replaces it |
| `exhibits[].composition` | halo / satellites / shards / inner core counts and motion |
| `exhibits[].material` | URP Lit material parameters (roughness→smoothness, metalness, clearcoat where available) |
| `gallery.ringRadius` etc. | `GalleryLayout.RingLayout` placement |

## To make this a real PICO build (on Windows/macOS)

1. Install Unity 2022.3 LTS+ (per PICO Unity Integration SDK v3.4.0 docs —
   version recorded in `../PICO-SDK-RESEARCH.md`; re-verify before use).
2. Create a 3D (URP) project, copy `Assets/PicoSpace/` into it.
3. Import the **PICO Unity Integration SDK** package from PICO's official
   GitHub/docs, run its project setup (Android target, PICO device profile),
   and add its XR rig / controller prefabs. **This step is deliberately not
   faked here** — no SDK types are referenced in these scripts, so they
   compile against stock UnityEngine + UnityEngine.XR only.
4. Wire `PlayerRig` to the SDK rig (replace the generic
   `UnityEngine.XR.InputDevices` polling with the SDK's input if preferred),
   author the six exhibit prefabs (or keep the procedural spawner), and set
   the info panel canvas to World Space.
5. Build for Android, deploy to a PICO headset / emulator, and only then
   claim a native build — with the build log and a capture as evidence.

## Keeping the scaffold in sync

The catalogue JSON is generated: edit `src/core/catalogueData.js`, run
`npm run export:catalogue` at the repo root, and both
`catalogue/exhibits.json` and `Assets/PicoSpace/Resources/exhibits.json`
update. `npm test` fails if they drift.
