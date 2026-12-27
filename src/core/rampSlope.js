// PicoSpace Gallery core utility — pure, unit-tested.
// Ramp slope ratios; ADA maximum running slope is 1:12.
export const slopePercent = (rise, run) => {
  if (!(run > 0)) throw new RangeError('run must be > 0');
  return rise / run * 100;
};
export const ratioDenominator = (rise, run) => run / rise;
export const maxRiseForRun = (run, denominator = 12) => run / denominator;
export const minRunForRise = (rise, denominator = 12) => rise * denominator;
export const isAdaCompliant = (rise, run) => rise / run <= 1 / 12;
