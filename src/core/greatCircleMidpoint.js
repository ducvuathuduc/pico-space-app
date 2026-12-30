// PicoSpace Gallery core utility — pure, unit-tested.
// Midpoint of the great circle between two lat/lon points (degrees).
const rad=(d)=>d*Math.PI/180, deg=(r)=>r*180/Math.PI;
export const greatCircleMidpoint = (lat1,lon1,lat2,lon2) => {
  const p1=rad(lat1),p2=rad(lat2),dl=rad(lon2-lon1);
  const bx=Math.cos(p2)*Math.cos(dl), by=Math.cos(p2)*Math.sin(dl);
  const pm=Math.atan2(Math.sin(p1)+Math.sin(p2),Math.hypot(Math.cos(p1)+bx,by));
  const lm=rad(lon1)+Math.atan2(by,Math.cos(p1)+bx);
  let lon=deg(lm); lon=((lon+540)%360)-180;
  return {lat:deg(pm),lon};
};
