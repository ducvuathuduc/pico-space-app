# PicoSpace Gallery

A minimal, real WebXR spatial gallery built for the **PICO Space Program — Build with AI** (PICO Space Program Perk Platform / Devpost "Build with AI - PICO Space Program").

Six procedural 3D objects stand on pedestals in a circular gallery room. In VR you point at an object and pull the trigger to select it; on desktop you click it, drag to look around, and move with WASD. The selected object is highlighted, enlarged, and its name/description are shown in the HUD.

## Why WebXR, not Unity / Android

- **Research note (honest):** the live web search for the official PICO SDK docs failed in this session — `browser.search` returned HTTP 429 (rate-limited) after 3 attempts, so no PICO SDK version number is claimed here as a verified fact. Do not treat any SDK version in this repo as verified.
- The stack was therefore chosen to avoid depending on a versioned PICO SDK at all: **WebXR** is the PICO Browser's supported VR API, so this app runs on PICO headsets through the PICO Browser with no Unity editor, no Android SDK, and no headset needed to build or verify it on desktop.
- A Unity port using the PICO Unity Integration SDK is a documented future step (see below), not something this repo pretends to contain.

## Stack

- [Three.js](https://threejs.org/) **0.180.0** — scene, meshes, `VRButton`, controller input
- [Vite](https://vite.dev/) **7.2.2** — dev server + production build
- WebXR `immersive-vr`, reference space `local-floor`, controller `selectstart`
- Node.js 24, plain ES modules. No headset, no paid service, no account needed.

## Run it (desktop, no headset)

```bash
npm install
npm run dev
```

Open the printed local URL. Drag to look, WASD to move, click an object to select it.

## Run it on a PICO headset

1. Build and host the production output (any static host, HTTPS required for WebXR):
   ```bash
   npm run build
   # serve dist/ over HTTPS, e.g. Vercel / Netlify / GitHub Pages
   ```
2. On the PICO headset, open the hosted URL in the **PICO Browser**.
3. Tap **ENTER VR**, put the headset on, and pull the trigger while pointing at an object to select it.

## Build & verify (what was actually run)

```bash
npm run build    # Vite production build -> dist/
npm test         # node:test — gallery catalogue: 6 exhibits, unique ids, allowed geometries, hex colours
npm run verify   # post-build static check: WebXR strings in src/main.js + dist/index.html + dist/assets exist
```

Verification run in this session (Linux VM, no headset):

- `npm run build` — **passed** (Vite build, output in `dist/`)
- `npm test` — **passed** (3 tests)
- `npm run verify` — **passed**

Those are the only verification claims made here. The app has **not** been run on a physical PICO headset in this session — that step is still open (see below).

## What is NOT in this app (honesty notes)

- The six objects are **procedurally generated** Three.js geometries. No Tripo-generated 3D asset is bundled and none is claimed.
- No Claude Pro, AI credits, Mac Mini, or prize is claimed. The PICO program awards points/perks for a verified project; this repo is only the project itself, not a submission.
- No fake users, metrics, or screenshots are included.

## Project structure

```
index.html            entry page + HUD
src/main.js           Three.js scene, WebXR session, controller + mouse input
src/gallery.js        exhibit catalogue (pure data, unit-tested)
tests/gallery.test.mjs
scripts/verify.mjs    post-build static verification
vite.config.js
```

## PICO Space Program submission — next steps (not done yet)

1. Create the GitHub repo (do not push yet — see below):
   ```bash
   gh repo create ducvuathuduc/pico-space-app --public --description "PicoSpace Gallery — a minimal WebXR spatial gallery for the PICO Space Program (Build with AI)"
   ```
   Or create it on github.com as `ducvuathuduc/pico-space-app` (public).
2. Push this local repo:
   ```bash
   cd ~/workspace/pico-space-app
   git remote add origin https://github.com/ducvuathuduc/pico-space-app.git
   git push -u origin main
   ```
3. In the PICO Perk Platform, add the repo as the verified project (commits after 18/11/2026 — this repo's commits qualify).
4. Register/submit it on Devpost "Build with AI - PICO Space Program" before **03:00, 02/02/2027 (VN)**.
5. On a PICO headset, open the hosted build, record a short walkthrough, and use it for the hacker-visual / project-post steps.

## Future work (not done)

- Replace one or more procedural objects with a real Tripo-generated GLB.
- Port the same gallery to Unity with the PICO Unity Integration SDK for a native PICO build, once the SDK version is verified from the official docs.
- Add hand tracking / teleport movement if the program's judges ask for it.
