// PicoSpace Gallery core utility — pure, unit-tested.

// Approximate black-body colour for a colour temperature (Tanner Helland's
// fit), so lighting presets can be authored in kelvin: 2700K warm gallery
// spots through 6500K daylight. Returns 0-255 channels.
export function kelvinToRgb(kelvin) {
  if (!Number.isFinite(kelvin)) throw new RangeError('kelvin must be finite');
  const t = Math.min(40000, Math.max(1000, kelvin)) / 100;
  const clamp = v => Math.min(255, Math.max(0, Math.round(v)));
  const r = t <= 66 ? 255 : 329.698727446 * Math.pow(t-60, -0.1332047592);
  const g = t <= 66
    ? 99.4708025861 * Math.log(t) - 161.1195681661
    : 288.1221695283 * Math.pow(t-60, -0.0755148492);
  const b = t >= 66 ? 255 : t <= 19 ? 0
    : 138.5177312231 * Math.log(t-10) - 305.0447927307;
  return { r: clamp(r), g: clamp(g), b: clamp(b) };
}
