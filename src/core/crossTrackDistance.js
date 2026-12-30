// PicoSpace Gallery core utility — pure, unit-tested.
// Signed cross-track distance from a great-circle path (spherical earth).
const rad=(d)=>d*Math.PI/180;
const EARTH_R_KM=6371.0088;
const angularDist=(lat1,lon1,lat2,lon2)=>{
  const dp=rad(lat2-lat1),dl=rad(lon2-lon1);
  const a=Math.sin(dp/2)**2+Math.cos(rad(lat1))*Math.cos(rad(lat2))*Math.sin(dl/2)**2;
  return 2*Math.asin(Math.min(1,Math.sqrt(a)));
};
const bearing=(lat1,lon1,lat2,lon2)=>{
  const dl=rad(lon2-lon1);
  const y=Math.sin(dl)*Math.cos(rad(lat2));
  const x=Math.cos(rad(lat1))*Math.sin(rad(lat2))-Math.sin(rad(lat1))*Math.cos(rad(lat2))*Math.cos(dl);
  return Math.atan2(y,x);
};
export const crossTrackKm = (lat,lon,startLat,startLon,endLat,endLon) => {
  const d13=angularDist(startLat,startLon,lat,lon);
  const t13=bearing(startLat,startLon,lat,lon);
  const t12=bearing(startLat,startLon,endLat,endLon);
  return Math.asin(Math.sin(d13)*Math.sin(t13-t12))*EARTH_R_KM;
};
