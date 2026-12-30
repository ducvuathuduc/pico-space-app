// PicoSpace Gallery core utility — pure, unit-tested.
// Erythemal irradiance: 1 UV index unit = 25 mW/m2. 1 SED = 100 J/m2.
export const erythemalWm2 = (uvi) => uvi*0.025;
// Minutes to accumulate a dose in SED at a constant UVI.
export const minutesToSed = (uvi, sed=1) => {
  if (uvi<=0) throw new RangeError('UVI must be > 0');
  return (sed*100/erythemalWm2(uvi))/60;
};
export const uvCategory = (uvi) =>
  uvi<3?'low':uvi<6?'moderate':uvi<8?'high':uvi<11?'very-high':'extreme';
