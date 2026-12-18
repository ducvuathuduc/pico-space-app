// Angle helpers for snap-turn / heading math, degrees at the boundary.
export function normalizeDeg(deg){return ((deg%360)+360)%360;}
export function shortestDiffDeg(from,to){
  let d=normalizeDeg(to-from);if(d>180)d-=360;return d;
}
export function lerpAngleDeg(from,to,t){return normalizeDeg(from+shortestDiffDeg(from,to)*t);}
