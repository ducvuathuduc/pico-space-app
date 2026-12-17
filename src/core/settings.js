// User settings (pure logic): defaults, validation/clamping, merge.
// Unknown keys never survive a load, so stale storage cannot break the app.
export const DEFAULT_SETTINGS = Object.freeze({ reducedMotion: false, textScale: 1, language: 'en', snapTurnDeg: 30 });
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export function validateSettings(input = {}) {
  const s = { ...DEFAULT_SETTINGS };
  if (typeof input.reducedMotion === 'boolean') s.reducedMotion = input.reducedMotion;
  if (Number.isFinite(input.textScale)) s.textScale = clamp(input.textScale, 0.8, 1.6);
  if (['en', 'vi'].includes(input.language)) s.language = input.language;
  if (Number.isFinite(input.snapTurnDeg)) s.snapTurnDeg = clamp(Math.round(input.snapTurnDeg / 15) * 15, 15, 90);
  return s;
}
export function parseSettings(json) {
  try { return validateSettings(JSON.parse(json ?? '{}')); } catch { return { ...DEFAULT_SETTINGS }; }
}
export function serializeSettings(settings) { return JSON.stringify(validateSettings(settings)); }
