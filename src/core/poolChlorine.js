// PicoSpace Gallery core utility — pure, unit-tested.
// Grams of product to raise free chlorine by deltaPpm in volumeLitres.
// 1 ppm = 1 mg/L; divide by product purity fraction (e.g. 0.65 cal-hypo).
export const chlorineDoseGrams = (volumeLitres, deltaPpm, purity = 1) => {
  if (!(volumeLitres > 0 && purity > 0 && purity <= 1)) throw new RangeError('bad volume/purity');
  return (volumeLitres * deltaPpm) / 1000 / purity;
};
export const shockDoseGrams = (volumeLitres, purity = 1) =>
  chlorineDoseGrams(volumeLitres, 10, purity);
export const chlorineStatus = (ppm) =>
  ppm < 1 ? 'low' : ppm <= 3 ? 'ideal' : ppm <= 5 ? 'high' : 'shock-level';
