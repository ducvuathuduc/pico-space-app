// PicoSpace Gallery core utility — pure, unit-tested.
// US EPA PM2.5 AQI via linear interpolation between breakpoints (ug/m3).
const BP=[[0,12,0,50],[12.1,35.4,51,100],[35.5,55.4,101,150],[55.5,150.4,151,200],[150.5,250.4,201,300],[250.5,350.4,301,400],[350.5,500.4,401,500]];
export const pm25Aqi = (ugm3) => {
  if (ugm3<0) throw new RangeError('concentration must be >= 0');
  const c=Math.min(ugm3,500.4);
  for (const [clo,chi,ilo,ihi] of BP) if (c<=chi) return Math.round((ihi-ilo)/(chi-clo)*(c-clo)+ilo);
  return 500;
};
export const aqiCategoryUs = (aqi) =>
  aqi<=50?'good':aqi<=100?'moderate':aqi<=150?'usg':aqi<=200?'unhealthy':aqi<=300?'very-unhealthy':'hazardous';
