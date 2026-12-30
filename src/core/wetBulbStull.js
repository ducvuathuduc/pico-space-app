// PicoSpace Gallery core utility — pure, unit-tested.
// Stull (2011) wet-bulb approximation from dry-bulb C and relative humidity %.
export const wetBulbStullC = (tempC, rhPercent) => {
  if (rhPercent<=0||rhPercent>100) throw new RangeError('RH must be in (0,100]');
  const t=tempC,r=rhPercent;
  return t*Math.atan(0.151977*Math.sqrt(r+8.313659))+Math.atan(t+r)-Math.atan(r-1.676331)
    +0.00391838*Math.pow(r,1.5)*Math.atan(0.023101*r)-4.686035;
};
// Wet-bulb depression is dry-bulb minus wet-bulb (>=0 in normal conditions).
export const wetBulbDepressionC = (tempC,rhPercent) => tempC-wetBulbStullC(tempC,rhPercent);
