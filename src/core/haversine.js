// PicoSpace Gallery core utility — pure, unit-tested.
// Great-circle distance/bearing for "nearby venues" on the gallery map.
const rad=d=>d*Math.PI/180;
export function haversineKm(a,b,radiusKm=6371){const dLat=rad(b.lat-a.lat),dLon=rad(b.lon-a.lon);
const h=Math.sin(dLat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLon/2)**2;
return 2*radiusKm*Math.asin(Math.sqrt(h));}
export function bearingDeg(a,b){const y=Math.sin(rad(b.lon-a.lon))*Math.cos(rad(b.lat));
const x=Math.cos(rad(a.lat))*Math.sin(rad(b.lat))-Math.sin(rad(a.lat))*Math.cos(rad(b.lat))*Math.cos(rad(b.lon-a.lon));
return (Math.atan2(y,x)*180/Math.PI+360)%360;}
export function nearestVenue(origin,venues){let best=null,bestD=Infinity;for(const v of venues){const d=haversineKm(origin,v);if(d<bestD){bestD=d;best=v;}}return best===null?null:{venue:best,distanceKm:bestD};}
