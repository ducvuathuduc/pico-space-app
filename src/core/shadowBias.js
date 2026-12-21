// PicoSpace Gallery core utility — pure, unit-tested.
// Recommends a shadow-map bias from texel size and surface slope: too
// little causes acne stripes, too much makes shadows detach (peter-pan).
export function recommendedShadowBias(texelSize, slope=0) {
  if (!(texelSize>0)) throw new RangeError('texelSize must be positive');
  const bias=texelSize*(0.5+Math.min(4,Math.max(0,slope)));
  return Math.min(0.01,Math.max(0.0001,bias));
}
export function shadowTexelSize(shadowCameraExtent, mapSize) {
  if (!(mapSize>0)) throw new RangeError('mapSize must be positive');
  return (2*shadowCameraExtent)/mapSize;
}
