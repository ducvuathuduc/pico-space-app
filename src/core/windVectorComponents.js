// PicoSpace Gallery core utility — pure, unit-tested.
// Meteorological wind: direction is where wind comes FROM (degrees).
// u (eastward) = -speed sin(dir), v (northward) = -speed cos(dir).
export const windComponents = (speedMs, directionFromDeg) => {
  const r=directionFromDeg*Math.PI/180;
  return {u:-speedMs*Math.sin(r), v:-speedMs*Math.cos(r)};
};
export const windFromComponents = (u, v) => {
  const speed=Math.hypot(u,v);
  let dir=Math.atan2(-u,-v)*180/Math.PI;
  if(dir<0) dir+=360;
  return {speedMs:speed, directionFromDeg:speed===0?0:dir};
};
