// Blend ambient light colour between two probes by visitor position.
export function blendColor(a, b, t) {
  const k = Math.min(1, Math.max(0, t));
  const mix = (x, y) => Math.round(x + (y - x) * k);
  return { r: mix(a.r, b.r), g: mix(a.g, b.g), b: mix(a.b, b.b) };
}
