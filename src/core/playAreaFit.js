// Scale the gallery ring so it fits the user's guardian play area.
export function fitScale(ringRadius, playWidth, playDepth, margin = 0.4) {
  const avail = Math.min(playWidth, playDepth) / 2 - margin;
  if (avail <= 0) return 0;
  return +Math.min(1, avail / ringRadius).toFixed(4);
}
export function fitsRoom(ringRadius, playWidth, playDepth) {
  return fitScale(ringRadius, playWidth, playDepth) >= 1;
}
