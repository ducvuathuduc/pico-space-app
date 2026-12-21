// PicoSpace Gallery core utility — pure, unit-tested.

// Sphere-vs-frustum test so off-screen exhibits can skip draw submission.
// Planes are {nx,ny,nz,d} with a unit normal pointing INTO the frustum;
// a point is inside when n·p + d >= 0 for every plane.
export function sphereFrustumState(center, radius, planes) {
  if (!(radius >= 0)) throw new RangeError('radius must be >= 0');
  let state = 'inside';
  for (const p of planes) {
    const dist = p.nx * center.x + p.ny * center.y + p.nz * center.z + p.d;
    if (dist < -radius) return 'outside';
    if (dist < radius) state = 'intersecting';
  }
  return state;
}
export function sphereVisible(center, radius, planes) {
  return sphereFrustumState(center, radius, planes) !== 'outside';
}
export function pointVisible(point, planes) {
  return sphereFrustumState(point, 0, planes) === 'inside';
}
