// PicoSpace Gallery core utility — pure, unit-tested.
// Multi-stop colour gradient sampling for accent ramps, progress rings
// and heatmap legends.
export function sampleGradient(stops, t) {
  if (!stops.length) throw new Error('gradient needs stops');
  const sorted = [...stops].sort((a, b) => a.at - b.at);
  const clamped = Math.max(sorted[0].at, Math.min(sorted[sorted.length - 1].at, t));
  for (let i = 1; i < sorted.length; i++) {
    if (clamped <= sorted[i].at) {
      const a = sorted[i - 1], b = sorted[i];
      const span = b.at - a.at;
      const f = span === 0 ? 0 : (clamped - a.at) / span;
      return a.color.map((channel, c) => channel + (b.color[c] - channel) * f);
    }
  }
  return [...sorted[sorted.length - 1].color];
}
