# PicoSpace Gallery — demo video

## File

- `pico-demo.mp4` — **64 seconds, 1280×720, 25 fps, H.264 (yuv420p), ~2.9 MB, silent (no audio track)**
- `poster.png` — thumbnail frame (Cone selected, banner visible), 1280×720
- **NOT uploaded to YouTube yet.** Upload needs the user's YouTube account.

## What the video shows (timeline)

| Time | What happens |
| --- | --- |
| 0:00–0:03 | Title card: PicoSpace Gallery, PICO Space Program — Build with AI, Three.js + WebXR |
| 0:03–0:09 | Wide view of the circular gallery room (5 of 6 pedestals visible) |
| 0:09–0:12 | Click selects **Torus Knot** — it enlarges, HUD shows its name + description |
| 0:12–0:15 | Click selects **Icosahedron** (purple, right) |
| 0:15–0:18 | Click selects **Torus** (red, left) |
| 0:18–0:21 | Click selects **Cone** (pink) — enlarged, HUD updates |
| 0:21–0:33 | Slow drag to look around the room (pan right, then left across the pedestals) |
| 0:33–0:40 | Strafe right with `D`, then back with `A` (lateral movement / parallax) |
| 0:40–0:47 | Slow drag back toward the centre view, closing hold |
| 0:47–0:58 | Hold on the room (final selection: Torus Knot, re-selected by the drag-end click at centre) |
| 0:58–1:04 | End card: Built with Three.js + WebXR, repo link, PICO Space Program — Build with AI |

The on-screen banner, visible through all demo footage, reads:
“DESKTOP PREVIEW — recorded on desktop, no headset | WebXR runs in the PICO Browser on a PICO headset”

## How it was recorded (exact)

- Served the already-built production output, no rebuild:
  `python3 -m http.server 8123 --bind 127.0.0.1` from `~/workspace/pico-space-app/dist/`
- Recorder: **Playwright (Python, venv `/tmp/demo-record-venv`) driving the Chromium already in the VM cache**
  (`~/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome`), headless, 1280×720,
  args `--no-sandbox --enable-unsafe-swiftshader --use-gl=angle --use-angle=swiftshader`
  (software WebGL — reported as WebGL 2.0 / OpenGL ES 3.0 Chromium).
  Script: `/tmp/demo-record/record.py` (video capture via Playwright `record_video`).
- Assembly: **ffmpeg 8.1.2** — title card (PIL/DejaVu, `/tmp/demo-record/cards.py`) 3 s
  + raw recording trimmed to start at 4 s (so the banner is present in every demo frame) 58 s
  + end card 3 s, concatenated, re-encoded libx264 CRF 20, yuv420p, 25 fps.
- Verification done: probe run confirmed WebGL 2.0, all 4 scripted clicks selected the intended
  exhibit (HUD titles checked in the script output), and frames were inspected visually at
  2 s / 12 s / 22 s / 35 s / 55 s of the raw recording and at 1 s / 10 s / 62 s of the final file.
  Only console error during recording was a 404 for `/favicon.ico` (the app has no favicon) — harmless.

## Honest headset note (read before submitting)

- **This is a desktop preview, not headset footage.** No PICO headset was available in this
  session, so the app was **not** run on a physical PICO headset and no immersive-VR session
  was recorded. The video shows the real app running (desktop fallback: click / drag / WASD)
  and says so on screen and on the title/end cards. Do **not** describe it as headset footage.
- The app itself is WebXR (`immersive-vr`, `local-floor`): on a PICO headset it is meant to be
  opened in the PICO Browser, where the same scene runs in VR and objects are selected with
  the controller trigger. That headset step is still open — if a headset becomes available,
  re-record the VR session and replace this video.
- The six objects are procedural Three.js geometries. No Tripo-generated asset is bundled
  or claimed. The APK (separate subagent work, release v1.0.0) is an Android WebView wrapper
  and has **no** immersive VR inside it — true VR is via the hosted build in the PICO Browser.

## YouTube upload (to do — needs the user's YouTube account)

1. Upload `pico-demo.mp4` to YouTube as **Public** (Devpost requires a public YouTube video under 3 minutes — this one is 1:04).
2. Use `poster.png` as the custom thumbnail if wanted.
3. Title, description and tags to paste:

**Title:**
```
PicoSpace Gallery — WebXR Spatial Gallery for the PICO Space Program (Desktop Preview)
```

**Description:**
```
PicoSpace Gallery is a minimal WebXR spatial gallery built for the PICO Space Program — Build with AI.

Six 3D objects stand on pedestals in a circular gallery room. In VR, point at an object and pull the trigger to select it; on desktop, click an object, drag to look around, and move with WASD. The selected object is highlighted, enlarged, and its name and description appear in the HUD.

Desktop preview: this video was recorded on desktop with no headset. WebXR (immersive-vr, local-floor) runs in the PICO Browser on a PICO headset — the same scene, the same selection interaction, with the controller trigger.

Built with Three.js + WebXR (Vite). No PICO Unity SDK, no Android native build for the VR session.

Repo: https://github.com/ducvuathuduc/pico-space-app
PICO Space Program: https://app.picospaceprogram.com
```

**Tags:**
```
PICO Space Program, WebXR, PICO XR, Three.js, VR, spatial gallery, Build with AI, Devpost, virtual reality, WebVR
```

4. After upload, paste the public YouTube link into the Devpost submission
   (draft 1342428, "Build with AI - PICO Space Program", deadline 03:00 02/02/2027 VN).
   Do not final-submit until the APK link is also in the draft.

## Related status (from the parent agent's notes, 09/12)

- PICO Space Program: 45/150 points, Cadet, #7 on the leaderboard; project id 17 BEING SCREENED.
- Devpost draft 1342428 saved, not finally submitted — was blocked on the APK (now done, release v1.0.0),
  this demo video, and the PICO developer account (code entry failed 3× — the user must type the
  code himself on the PICO SSO tab).
- Eligibility caveat: Devpost Official Rules (updated 08/12, §3) do **not** list Vietnam among
  eligible countries — a Vietnam resident is only a Non-Eligible Team Member, not prize-eligible
  as an entrant; portal perks are at the Sponsor's discretion. Keep this in mind before
  spending more effort on the submission.
