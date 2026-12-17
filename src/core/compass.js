// Compass (pure logic): heading -> cardinal + relative bearing to a target,
// so HUD can say "turn left" instead of showing raw radians.
const POINTS=['N','NE','E','SE','S','SW','W','NW'];
export function normalizeDegrees(deg){return ((deg%360)+360)%360;}
export function cardinal(deg){return POINTS[Math.round(normalizeDegrees(deg)/45)%8];}
export function bearingTo(from,to){
  return normalizeDegrees(Math.atan2(to.x-from.x,-(to.z-from.z))*180/Math.PI);}
export function relativeBearing(headingDeg,targetDeg){
  let d=normalizeDegrees(targetDeg-headingDeg); if(d>180)d-=360; return d;}
export function turnHint(headingDeg,targetDeg,tolerance=15){
  const d=relativeBearing(headingDeg,targetDeg);
  if(Math.abs(d)<=tolerance) return 'ahead';
  if(Math.abs(d)>=180-tolerance) return 'behind';
  return d>0?'right':'left';}
