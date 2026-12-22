// PicoSpace Gallery core utility — pure, unit-tested.
// HDR tone mapping curves (Reinhard, ACES filmic approximation) with
// exposure, matching the renderer's output transform choices.
export function reinhard(x) {
  const v = Math.max(0, x);
  return v / (1 + v);
}
export function aces(x) {
  const v = Math.max(0, x);
  return Math.min(1, Math.max(0, (v * (2.51 * v + 0.03)) / (v * (2.43 * v + 0.59) + 0.14)));
}
export function toneMapColor(rgb, exposure = 1, mode = 'aces') {
  const fn = mode === 'reinhard' ? reinhard : aces;
  return rgb.map((channel) => fn(channel * exposure));
}
