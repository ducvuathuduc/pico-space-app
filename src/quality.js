// Render-quality settings (pure data, unit-testable in Node).
// Sharpness strategy: cap pixel ratio at 2 (beyond that, mobile/PICO GPUs
// pay fill-rate for no visible gain), MSAA on the default framebuffer,
// SMAA in the desktop post chain, anisotropic procedural textures, and a
// modest XR framebuffer scale + low fixed foveation for sharper edges in
// the headset. Post-processing (bloom/SMAA) runs on desktop only — in XR
// the renderer draws directly so the compositor path stays native.
export const QUALITY = {
  maxPixelRatio: 2,
  xrFramebufferScale: 1.2,
  xrFoveation: 0.2,
  shadowMapSize: 2048,
  toneMappingExposure: 1.15,
  environmentIntensity: 0.55,
  bloom: { strength: 0.35, radius: 0.6, threshold: 0.85 },
};

export function pixelRatioFor(devicePixelRatio) {
  const dpr = Number.isFinite(devicePixelRatio) && devicePixelRatio > 0 ? devicePixelRatio : 1;
  return Math.min(dpr, QUALITY.maxPixelRatio);
}
