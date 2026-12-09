# PicoSpace Gallery — APK build

## The APK (real file, built 09/12/2026 on this VM)

- File: `dist-apk/picospace-gallery-1.0.0-debug.apk`
- Size: 160,701 bytes
- SHA-256: `0661502815a72f50f960ca0c3ccf2d7bfd1eb0dc918081779bf282dc9f7d6840`
- Package: `com.vtechstudio.picospacegallery`
- Version: `versionCode 1`, `versionName 1.0.0`
- `minSdk 26` (Android 8.0), `targetSdk 34`, `compileSdk 36`
- Launchable activity: `com.vtechstudio.picospacegallery.MainActivity` (landscape, fullscreen)
- Permissions: `INTERNET`, `ACCESS_NETWORK_STATE` only
- Signing: **debug key only** (`androiddebugkey`, conventional `android`/`android` debug credentials, keystore `android-shell/debug.keystore`, 2048-bit RSA, 10-year validity). This is a Devpost-test build, NOT a release key — never publish to Google Play with it.

## What it is

A minimal native Android shell (`android-shell/`) that loads the bundled
Vite production build (`dist/`, copied to `assets/www/`) in a fullscreen
WebView with JavaScript + WebGL enabled. No Unity, no Capacitor, no
remote server needed — the app runs offline from the APK.

## How it was built (no Unity, no Gradle)

Tools already on this VM (nothing installed, nothing paid):

- JDK 17 (`~/tools/jdk-17.0.21+9`), Android SDK `~/Android/sdk`
  (build-tools 36.0.0, platform android-36, `aapt2`, `d8`, `zipalign`,
  `apksigner`, `adb`)
- Web app rebuilt first: `npm run build` (Vite 7.2.2) + `npm test` (3/3 pass)

Steps (all run in `android-shell/`):

1. `aapt2 compile --dir res -o compiled_res.zip`
2. `aapt2 link -o app-unaligned.apk -I <android-36/android.jar> --manifest AndroidManifest.xml -A assets compiled_res.zip --auto-add-overlay`
3. `javac -encoding UTF-8 --release 11 -cp <android.jar> -d classes src/com/vtechstudio/picospacegallery/MainActivity.java`
4. `d8 --release --lib <android.jar> --output dex <MainActivity.class>`
5. Add `dex/classes.dex` at the APK root (zipfile append — this
   build-tools `aapt2` has no `add` subcommand)
6. `zipalign -f 4 app-unaligned.apk app-aligned.apk`
7. `keytool -genkeypair -alias androiddebugkey ...` (debug keystore, once)
8. `apksigner sign --ks debug.keystore --ks-pass pass:android --key-pass pass:android --out ../dist-apk/picospace-gallery-1.0.0-debug.apk app-aligned.apk`

Rebuild after any `dist/` change: re-run `npm run build`, re-copy
`dist/` into `android-shell/assets/www/`, then repeat steps 1–8
(steps 3–4 only if the Java code changed; step 7 only once).

## Verification actually run (09/12/2026, this VM)

- `apksigner verify --verbose`: **Verifies — v2 scheme: true, v3 scheme: true**, 1 signer (CN=Android Debug)
- `aapt dump badging`: package `com.vtechstudio.picospacegallery`,
  `versionCode='1' versionName='1.0.0'`, `sdkVersion:'26'`,
  `targetSdkVersion:'34'`, launchable-activity `MainActivity`,
  label `PicoSpace Gallery`, icons for all densities
- `dexdump`: DEX v035, 1 class — `Lcom/vtechstudio/picospacegallery/MainActivity;`
- Zip integrity: `testzip()` → `None` (OK); contents include
  `assets/www/index.html` (1,346 B) and
  `assets/www/assets/index-nWgzXMia.js` (490,155 B), **byte-identical
  to `dist/`** (SHA-256 compared)
- Web app itself: `npm run build` passed, `npm test` 3/3 passed

## Research: why this option (and what was rejected)

- **Official PICO path (Unity Integration SDK → Unity Editor → Android
  APK)** is real and is what PICO's docs describe
  (developer.picoxr.com — build platform Android, Build And Run to a
  PICO device/emulator). It requires a full Unity port of this web app
  plus the Unity Editor; that is a separate, much larger build, not a
  packaging of the existing WebXR app. Not done here.
- **Trusted Web Activity / Bubblewrap**: runs the site in Chrome via
  Custom Tabs, so WebXR *could* work — but it needs a live HTTPS host,
  a web manifest + service worker, and Digital Asset Links, and PICO
  devices do not ship Chrome as the TWA host. Unverifiable on this VM
  and on PICO. Not done here.
- **Capacitor / plain WebView**: same engine as the shell below, with
  more dependencies. The shell was built directly with `aapt2`/`d8`
  instead, so there is no extra framework to trust.
- **Chosen: native WebView shell.** Simplest real, free, verifiable
  APK for the existing web build.

## Honest limits — read before submitting

1. **No immersive VR inside the APK.** Android WebView does not
   expose `navigator.xr` (MDN: `isSessionSupported()` — Android
   WebView: No support). The app's own HUD will say
   "WebXR immersive-vr is not supported in this browser — desktop
   fallback active". The 3D gallery still renders and works in 2D
   (drag to look, click/tap to select). **For true VR, open the hosted
   build in the PICO Browser**, which does support WebXR.
2. **Not tested on a physical PICO headset or an emulator.** No
   headset or emulator was available on this VM. Installability is
   proven only by the signature/badging/zip checks above; on-device
   behaviour (including whether PICO OS accepts a debug-signed APK
   sideload, and how the file:// ES-module load behaves on the
   headset's WebView) is **unproven**. Test with `adb install` on a
   real PICO device before calling the submission finished.
   - The file:// ES-module load needs
     `setAllowUniversalAccessFromFileURLs(true)` (set in
     `MainActivity.java`); if a future WebView blocks it, the screen
     will stay on the HUD with no 3D scene — that failure mode is
     visible immediately on install.
3. **Debug-signed only.** Re-sign with a real release key before any
   store distribution.
4. **Landscape-locked** (`screenOrientation="landscape"`), matching a
   headset, but awkward on a phone.
5. **Eligibility note (from the parent agent, 09/12):** the Devpost
   Official Rules list does not include Vietnam as an eligible
   country — a VN resident is only a Non-Eligible Team Member, not
   prize-eligible as an entrant. This APK does not change that; it
   only unblocks the "APK link" field on draft 1342428.

## Release-upload steps (NOT done — do these when ready)

```bash
cd ~/workspace/pico-space-app
# 1. Commit the shell + this doc (debug.keystore and build
#    intermediates are gitignored via android-shell/.gitignore)
git add android-shell APK-BUILD.md
git commit -m "Add Android WebView shell APK build (debug-signed, v1.0.0)"
git push
# 2. Publish the APK as a GitHub release asset
gh release create v1.0.0 dist-apk/picospace-gallery-1.0.0-debug.apk \
  --title "PicoSpace Gallery v1.0.0 (debug APK)" \
  --notes "Debug-signed Android WebView shell. WebXR immersive-vr is NOT available inside the APK (WebView limit); use the hosted build in PICO Browser for true VR. See APK-BUILD.md."
# 3. Use the release asset URL as the APK link on Devpost draft 1342428
```

## Files

- `android-shell/AndroidManifest.xml` — package, SDK levels, permissions
- `android-shell/src/.../MainActivity.java` — WebView shell (the only Java file)
- `android-shell/res/` — strings, fullscreen theme, generated launcher icons
- `android-shell/assets/www/` — copy of the Vite `dist/` build (regenerate on rebuild)
- `android-shell/debug.keystore` — debug signing key, **gitignored, never commit**
- `android-shell/*.apk`, `compiled_res.zip`, `classes/`, `dex/` — build intermediates, gitignored
- `dist-apk/picospace-gallery-1.0.0-debug.apk` — the deliverable
