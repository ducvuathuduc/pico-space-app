# PICO SDK fix — research + build blocker (09/12/2026)

## Screening failure being fixed

PICO Space Program project id 17 (PicoSpace Gallery) fails the check
"Uses PICO spatial features — No PICO SDK imported;
`src/main.js:5-6` imports only three and
`three/addons/webxr/VRButton.js`. Targeting PICO Browser appears only in
`README.md:36`." Required fix: build with PICO Spatial SDK (Kotlin,
PICO OS 6) or PICO Unity SDK and push that code.

**Status after this work: NOT FIXED — blocked. No SDK code was built,
no fake `PicoSDK` import was added, nothing was faked.** Read the
blockers below before retrying.

## Official SDK options (from official PICO docs only)

| SDK | Version verified | Min. target | Source |
| --- | --- | --- | --- |
| PICO Spatial SDK (Kotlin, Android) | **6.3.4** is the line `pico-cli` 1.0.0 resolves to (template minor 6.3); **6.2.8** is the version the current SpatialML guide and API reference target | PICO OS 6, PICO Space Pro + PICO Emulator | `developer.picoxr.com/document/spatial-sdk/`, `developer.picoxr.com/document/spatial-toolkit/` (plugin 6.3.x adapts to SDK 6.3.x) |
| PICO Unity Integration SDK | **v3.4.0**, released 27 Feb 2026 | PICO OS 5.13.0+ (not Neo3 / PICO 4) | `developer.picoxr.com/document/unity/`, GitHub `Pico-Developer/PICO-Unity-Integration-SDK` |
| PICO Unity OpenXR SDK | **1.4.0**, 7 Apr 2025 | Unity 6 / AR Foundation 6 | PICO developer docs (via VRAR wiki summary of official docs) |
| PICO Unreal Integration SDK | **v3.2**, released 29 May 2025 | PICO OS 5.13.0+ | `developer.picoxr.com/blog/sdk-320/` |
| PICO CLI (toolchain, not an SDK) | **1.0.0** (public), installed on this VM 09/12/2026 via `npm install -g @picoxr/pico-cli` | Node 20+ | `developer.picoxr.com/resources/?platform=spatial` |

Spatial SDK modules (official docs,
`document/spatial-sdk/project-structure-and-dependency-configuration/`):

- `com.pico.spatial.core` / `core` — Spatial Pack (ECS, rendering, physics)
- `com.pico.spatial.sense` / `sense` — Sense Pack (anchors, mesh, planes)
- `com.pico.spatial.tracking` / `tracking` — Tracking Pack (HMD/controller/hand)
- `com.pico.spatial.ui` / `platform`, `foundation`, `design` — Spatial UI (Jetpack Compose, `PicoTheme`, no Material/Material3)
- `com.pico.spatial.foundation` / `foundation`
- Maven repo for these artifacts (official docs):
  `https://artifact.bytedance.com/repository/Volcengine`
- The template's `libs.versions.toml` pins the SDK via a `bom` version.
  **The exact BOM group/artifact coordinates were NOT retrievable from
  the official docs text** (only group IDs + artifact IDs are published
  there), so a hand-written Gradle project would require inventing
  coordinates — not done.

Other verified facts:

- PICO Spatial SDK is for **PICO OS 6 only, which runs only on PICO Space
  Pro and the PICO Emulator** (per PICO's own docs/FAQ).
- PICO OS 6 / Space Pro apps are built with the **PICO Spatial Plugin
  for Android Studio** (JetBrains Marketplace, Global outside mainland
  China; plugin 6.3.x ↔ SDK/Emulator/Editor 6.3.x) or with **PICO CLI**:
  `npm install -g @picoxr/pico-cli && pico-cli setup`, then
  `pico-cli project create --sdk-type spatial --template
  planar|volumetric|stage`.
- The program's own setup doc,
  `https://picospaceprogram.com/setup/native-kotlin.md` (rev 2026-10-08),
  says: **"Host platform: macOS and Windows"**; reference workflow
  verified on macOS, Windows untested. Linux / VM is not a supported host.
- Other contestants' Devpost entries (NeuroAtlas XR, OrbitalLab XR) built
  native Kotlin + SpatialUI against Spatial SDK **6.2.8** and verified on
  the official PICO OS 6 Emulator **6.2.1** with `@picoxr/pico-cli` —
  so the CLI path works on a supported host.

## What was tried on this VM (Linux, 09/12/2026) — all failed

Environment: Node v24.22.1, npm 10.9.4, JDK 17 (`~/tools/jdk-17.0.21+9`),
Android SDK `~/Android/sdk` (build-tools 36.0.0, platform android-36 only),
Gradle 9.3.1, 51 GB free disk, 7.8 GB RAM. No Android Studio, no headset,
no emulator.

1. `pico-cli` 1.0.0 installed fine; `pico-cli setup --region row
   --agent-tool codex --yes` completed (general plugin
   `pico-general-agentic-tools` 1.0.0, region `row`). Warnings:
   managed CLIs (pico-aps/auth/release/sgs) failed to prepare with
   `EPERM: operation not permitted, fchown` (sandbox blocks chown);
   PICO_HOME / Primer not ready; knowledge data not downloaded.
2. `pico-cli doctor` → **FAILED**: `COMMON_PICO_HOME` (PICO_HOME is not
   configured), `COMMON_ANDROID_SDK` (Android SDK is not installed —
   the doctor only recognises an SDK registered through Primer, not
   `ANDROID_HOME`).
3. `pico-cli primer doctor --fix` → **FAILED**:
   `primer-cli env setup --simple-mode did not return a valid absolute
   picoHomeNewPath`.
4. Root cause, verbatim from primer-cli 0.0.2-alpha.7 itself:
   `[ERROR] Unsupported operating system: linux. Env setup is only
   supported on macOS and Windows.`
5. `pico-cli project create --sdk-type spatial --template stage --name
   PicoSpaceGallery --package com.vtechstudio.picospacegallery`
   → **FAILED**: `MANIFEST_UNAVAILABLE` — "The tool manifest for
   channel 'global' could not be loaded; no template download URL is
   available." (SDK 6.3.4, template minor 6.3.) The manifest lives at
   `https://lf-devtools.picoxr.com/obj/spatial-toolbox/oversea/primer-cli/primer-cli.json`
   (found in primer-cli's own code) and could not be loaded here.
6. `primer-cli project init --offline` (both SDK lines 6.3 and 6.2.8)
   → **FAILED**: `LOCAL_TEMPLATE_MISSING` — "Offline mode: complete
   selected templates for SDK line 6.3 / 6.2 are not installed or
   bundled." Templates are never bundled; they must be downloaded via
   the manifest in (5).
7. Hand-written Gradle project against the Volcengine Maven repo: **not
   attempted** — no verified BOM coordinates (see above), and the SDK
   AARs would still have to be downloaded from PICO's hosts, whose
   manifest endpoint already fails to load from this environment.

## What this does NOT prove

- The user's PICO developer org **not being ID-verified was never
  reached as a blocker** — the failures above happen before any org /
  account check. The SDK download itself does not require org
  verification; the blockers are the Linux host and the unreachable
  tool manifest.
- No claim is made that the SDK is unobtainable in general — only that
  it is unobtainable **on this Linux VM with this toolchain state**.

## Remedy (do this on a supported host)

1. On the user's own laptop (macOS or Windows, per the official setup
   doc): install Node 20+, Android Studio 2025.1.x+ (2026.1.4
   recommended), Android SDK Platform 35 + sources, then
   `npm install -g @picoxr/pico-cli && pico-cli setup --region row`.
2. `pico-cli project create --sdk-type spatial --template stage --name
   PicoSpaceGallery --package com.vtechstudio.picospacegallery`
   (stage = immersive / room-scale, matches the gallery; `volumetric`
   is the 3D-model-viewer alternative).
3. Implement the gallery natively in Kotlin + SpatialUI (`PicoTheme`,
   `SpatialView` + ECS entities for the six exhibits, no Material3),
   build `./gradlew assembleDebug`, verify on the PICO Emulator
   (no headset needed — emulator-only submissions are accepted).
4. Copy the finished project into this repo under `pico-sdk/`, commit
   and push. Keep the existing WebXR app untouched.
5. Alternative if Kotlin is unavailable: Unity track with PICO Unity
   Integration SDK v3.4.0 (Unity 2022.3 LTS+, GitHub
   `PICO-Unity-Integration-SDK`) — much heavier, needs a full Unity
   install; not attempted here.

## Files

- This file: `PICO-SDK-RESEARCH.md` (research + blocker record only;
  it is not SDK code and does not satisfy the screening check).
- No `pico-sdk/` directory was left behind (empty scaffold dir removed);
  the repo is otherwise unchanged by this task.
