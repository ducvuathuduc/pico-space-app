// PicoSpace Gallery core utility — pure, unit-tested.
// Finger curl from three joint positions (base, middle, tip): the angle
// at the middle joint maps to 0 = straight, 1 = fully curled fist.
export function jointAngle(a,b,c) {
  const v1=a.map((v,i)=>v-b[i]), v2=c.map((v,i)=>v-b[i]);
  const l1=Math.hypot(...v1), l2=Math.hypot(...v2);
  if (l1===0||l2===0) throw new RangeError('degenerate joint');
  const dot=v1.reduce((s,v,i)=>s+v*v2[i],0)/(l1*l2);
  return Math.acos(Math.min(1,Math.max(-1,dot)));
}
export function fingerCurl(a,b,c) {
  // Straight finger: angle ~PI. Fully curled: angle approaches ~0.6 rad.
  const angle = jointAngle(a,b,c);
  return Math.min(1, Math.max(0, (Math.PI-angle)/(Math.PI-0.6)));
}
export function isFist(curls, threshold=0.7) {
  return curls.length>0 && curls.every(c=>c>=threshold);
}
