// PicoSpace Gallery core utility — pure, unit-tested.
// Quaternion helpers ([x,y,z,w]) for blending head/controller poses and
// measuring how far the visitor turned between two samples.
export function quatNormalize(q) {
  const len = Math.hypot(...q);
  if (len === 0) throw new RangeError('zero quaternion');
  return q.map(v=>v/len);
}
export function quatAngleBetween(a,b) {
  const qa=quatNormalize(a), qb=quatNormalize(b);
  const dot = Math.min(1, Math.abs(qa.reduce((s,v,i)=>s+v*qb[i],0)));
  return 2*Math.acos(dot); // radians, shortest arc (q and -q are identical)
}
export function quatSlerp(a,b,t) {
  let qa=quatNormalize(a), qb=quatNormalize(b);
  let dot = qa.reduce((s,v,i)=>s+v*qb[i],0);
  if (dot < 0) { qb = qb.map(v=>-v); dot = -dot; }
  t = Math.min(1,Math.max(0,t));
  if (dot > 0.9995) return quatNormalize(qa.map((v,i)=>v+(qb[i]-v)*t));
  const theta = Math.acos(Math.min(1,dot)), sin = Math.sin(theta);
  const wa = Math.sin((1-t)*theta)/sin, wb = Math.sin(t*theta)/sin;
  return qa.map((v,i)=>wa*v+wb*qb[i]);
}
