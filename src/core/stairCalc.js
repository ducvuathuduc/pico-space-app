// PicoSpace Gallery core utility — pure, unit-tested.
// Stair geometry with Blondel's formula 2*riser + tread ~= 630mm.
export const riserCount = (totalRiseMm, maxRiserMm = 190) => {
  if (!(totalRiseMm > 0 && maxRiserMm > 0)) throw new RangeError('rise values must be > 0');
  return Math.ceil(totalRiseMm / maxRiserMm);
};
export const actualRiserMm = (totalRiseMm, count) => totalRiseMm / count;
export const treadFromBlondelMm = (riserMm) => 630 - 2 * riserMm;
export const isComfortableStair = (riserMm, treadMm) => {
  const s = 2 * riserMm + treadMm;
  return s >= 600 && s <= 650 && riserMm >= 150 && riserMm <= 190;
};
