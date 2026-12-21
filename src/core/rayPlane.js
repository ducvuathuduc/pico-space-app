// PicoSpace Gallery core utility — pure, unit-tested.
// Ray/plane intersection used to validate where a teleport arc lands on
// the gallery floor (or a wall) before committing the move.
export function intersectRayPlane(origin, dir, planePoint, planeNormal) {
  const denom = dir[0]*planeNormal[0] + dir[1]*planeNormal[1] + dir[2]*planeNormal[2];
  if (Math.abs(denom) < 1e-9) return null; // parallel: never lands
  const d = [planePoint[0]-origin[0], planePoint[1]-origin[1], planePoint[2]-origin[2]];
  const t = (d[0]*planeNormal[0] + d[1]*planeNormal[1] + d[2]*planeNormal[2]) / denom;
  if (t < 0) return null; // plane is behind the visitor
  return { t, point: [origin[0]+dir[0]*t, origin[1]+dir[1]*t, origin[2]+dir[2]*t] };
}
export function floorHit(origin, dir) {
  return intersectRayPlane(origin, dir, [0,0,0], [0,1,0]);
}
