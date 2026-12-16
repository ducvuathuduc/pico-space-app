// Adaptive quality governor (pure logic, unit-tested in Node).
//
// The gallery targets a 90 Hz headset frame (11.1 ms). The governor watches
// real frame times in windows, and steps quality tiers down fast when the
// frame budget is blown, but only steps back up after sustained headroom —
// hysteresis, so it never oscillates visibly. Tier knobs are applied by
// main.js (pixel ratio, bloom, particle draw range, shadow map, XR
// framebuffer scale/foveation); this module only decides.
//
// Sharpness strategy at the top tier: pixel ratio capped at 2 (beyond that
// mobile/PICO GPUs pay fill-rate for no visible gain), MSAA + desktop SMAA,
// anisotropic procedural textures, XR framebuffer scale 1.2 with low fixed
// foveation. Post-processing runs on desktop only; XR renders directly so
// the compositor path stays native.

export const QUALITY_TIERS = Object.freeze([
  Object.freeze({
    name: 'ultra',
    maxPixelRatio: 2,
    xrFramebufferScale: 1.2,
    xrFoveation: 0.2,
    shadowMapSize: 2048,
    bloom: true,
    particleFraction: 1,
    accentLights: true,
  }),
  Object.freeze({
    name: 'high',
    maxPixelRatio: 1.5,
    xrFramebufferScale: 1.1,
    xrFoveation: 0.35,
    shadowMapSize: 2048,
    bloom: true,
    particleFraction: 0.7,
    accentLights: true,
  }),
  Object.freeze({
    name: 'balanced',
    maxPixelRatio: 1.25,
    xrFramebufferScale: 1.0,
    xrFoveation: 0.5,
    shadowMapSize: 1024,
    bloom: false,
    particleFraction: 0.4,
    accentLights: true,
  }),
  Object.freeze({
    name: 'performance',
    maxPixelRatio: 1,
    xrFramebufferScale: 0.9,
    xrFoveation: 0.7,
    shadowMapSize: 1024,
    bloom: false,
    particleFraction: 0.15,
    accentLights: false,
  }),
]);

export const QUALITY = {
  ...QUALITY_TIERS[0],
  toneMappingExposure: 1.15,
  environmentIntensity: 0.55,
  bloomSettings: { strength: 0.35, radius: 0.6, threshold: 0.85 },
  // Back-compat alias used by older code paths.
  bloom: { strength: 0.35, radius: 0.6, threshold: 0.85 },
};

export function tierByName(name) {
  return QUALITY_TIERS.find((t) => t.name === name) ?? QUALITY_TIERS[0];
}

export function pixelRatioFor(devicePixelRatio, tier = QUALITY_TIERS[0]) {
  const dpr = Number.isFinite(devicePixelRatio) && devicePixelRatio > 0 ? devicePixelRatio : 1;
  return Math.min(dpr, tier.maxPixelRatio);
}

/** Instantaneous tier a single frame time deserves (no hysteresis). */
export function tierForFrameTime(frameMs) {
  if (!Number.isFinite(frameMs) || frameMs <= 0) return QUALITY_TIERS[0];
  if (frameMs <= 11.1) return QUALITY_TIERS[0]; // 90 Hz
  if (frameMs <= 13.9) return QUALITY_TIERS[1]; // ~72 Hz
  if (frameMs <= 16.7) return QUALITY_TIERS[2]; // 60 Hz
  return QUALITY_TIERS[3];
}

/**
 * Stateful governor. Feed it every frame's duration (ms); it evaluates the
 * mean of each `windowSize`-frame window:
 *  - mean > downgradeMs  -> step down immediately (protect frame rate)
 *  - mean < upgradeMs for `upgradeWindows` consecutive windows -> step up
 *  - otherwise hold. After any change, `cooldownWindows` windows are ignored
 *    so the effect of the change is what gets measured next.
 * Spike frames are clamped so one hitch (GC, shader compile) cannot tank
 * the tier on its own. Invalid samples are ignored.
 */
export function createQualityGovernor({
  initialTier = 'ultra',
  windowSize = 45,
  downgradeMs = 12.5,
  upgradeMs = 9.5,
  upgradeWindows = 3,
  cooldownWindows = 2,
  spikeClampMs = 50,
} = {}) {
  let tierIndex = Math.max(0, QUALITY_TIERS.findIndex((t) => t.name === initialTier));
  let samples = 0;
  let sumMs = 0;
  let goodWindows = 0;
  let cooldown = 0;
  let evaluations = 0;

  function evaluate(meanMs) {
    evaluations += 1;
    if (cooldown > 0) {
      cooldown -= 1;
      return false;
    }
    if (meanMs > downgradeMs && tierIndex < QUALITY_TIERS.length - 1) {
      // Severe overload skips a tier — one big step beats two hitches.
      tierIndex = Math.min(
        QUALITY_TIERS.length - 1,
        tierIndex + (meanMs > downgradeMs * 1.8 ? 2 : 1),
      );
      goodWindows = 0;
      cooldown = cooldownWindows;
      return true;
    }
    if (meanMs < upgradeMs && tierIndex > 0) {
      goodWindows += 1;
      if (goodWindows >= upgradeWindows) {
        tierIndex -= 1;
        goodWindows = 0;
        cooldown = cooldownWindows;
        return true;
      }
      return false;
    }
    goodWindows = 0;
    return false;
  }

  return {
    /** Returns { tier, changed, meanMs } — meanMs null until a window fills. */
    update(frameMs) {
      if (!Number.isFinite(frameMs) || frameMs <= 0) {
        return { tier: QUALITY_TIERS[tierIndex], changed: false, meanMs: null };
      }
      samples += 1;
      sumMs += Math.min(frameMs, spikeClampMs);
      if (samples < windowSize) {
        return { tier: QUALITY_TIERS[tierIndex], changed: false, meanMs: null };
      }
      const meanMs = sumMs / samples;
      samples = 0;
      sumMs = 0;
      const changed = evaluate(meanMs);
      return { tier: QUALITY_TIERS[tierIndex], changed, meanMs };
    },
    get tier() {
      return QUALITY_TIERS[tierIndex];
    },
    get tierIndex() {
      return tierIndex;
    },
    get evaluations() {
      return evaluations;
    },
    /** Force a tier (e.g. XR session start pins 'high' on standalone GPUs). */
    setTier(name) {
      const i = QUALITY_TIERS.findIndex((t) => t.name === name);
      if (i === -1) return false;
      tierIndex = i;
      samples = 0;
      sumMs = 0;
      goodWindows = 0;
      cooldown = cooldownWindows;
      return true;
    },
  };
}
