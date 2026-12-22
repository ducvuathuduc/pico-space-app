// PicoSpace Gallery core utility — pure, unit-tested.
// Half-life decayed event score for "trending exhibits": recent likes
// and visits outweigh old ones smoothly.
export function decayFactor(ageMs, halfLifeMs) {
  if (halfLifeMs <= 0) throw new Error('halfLifeMs must be positive');
  return 0.5 ** (Math.max(0, ageMs) / halfLifeMs);
}
export function decayedScore(events, now, halfLifeMs) {
  return events.reduce(
    (sum, event) => sum + (event.weight ?? 1) * decayFactor(now - event.t, halfLifeMs), 0);
}
