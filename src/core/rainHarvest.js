// PicoSpace Gallery core utility — pure, unit-tested.
// 1 mm of rain on 1 m^2 = 1 litre, scaled by runoff coefficient.
export const harvestLitres = (roofM2, rainMm, runoff = 0.85) =>
  roofM2 * rainMm * runoff;
export const annualHarvestLitres = (roofM2, annualRainMm, runoff = 0.85) =>
  harvestLitres(roofM2, annualRainMm, runoff);
export const tankDays = (tankLitres, dailyUseLitres) => tankLitres / dailyUseLitres;
export const roofForTarget = (targetLitres, rainMm, runoff = 0.85) =>
  targetLitres / (rainMm * runoff);
