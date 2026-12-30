// PicoSpace Gallery core utility — pure, unit-tested.
// UTM zone from longitude (with the Norway/Svalbard exceptions omitted)
// and central meridian; latitude band letter (C..X skipping I,O).
export const utmZoneNumber = (lonDeg) => {
  if(lonDeg<-180||lonDeg>180) throw new RangeError('longitude out of range');
  return Math.min(60,Math.floor((lonDeg+180)/6)+1);
};
export const utmCentralMeridianDeg = (zone) => (zone-1)*6-180+3;
export const utmLatitudeBand = (latDeg) => {
  if(latDeg<-80||latDeg>84) return null;
  const bands='CDEFGHJKLMNPQRSTUVWX';
  return bands[Math.min(bands.length-1,Math.floor((latDeg+80)/8))];
};
