// PicoSpace Gallery core utility — pure, unit-tested.
// Cubic Bezier evaluation for smooth guided-tour camera glides between
// exhibits (position + derivative for look-ahead orientation).
const clamp01 = (t)=>Math.min(1,Math.max(0,t));
export function cubicBezierPoint(p0,p1,p2,p3,t) {
  t = clamp01(t); const u = 1-t;
  const w = [u*u*u, 3*u*u*t, 3*u*t*t, t*t*t];
  const pts = [p0,p1,p2,p3];
  return [0,1,2].map(i=>w.reduce((s,wj,j)=>s+wj*pts[j][i],0));
}
export function cubicBezierTangent(p0,p1,p2,p3,t) {
  t = clamp01(t); const u = 1-t;
  return [0,1,2].map(i=>3*u*u*(p1[i]-p0[i]) + 6*u*t*(p2[i]-p1[i]) + 3*t*t*(p3[i]-p2[i]));
}
