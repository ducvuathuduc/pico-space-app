// PicoSpace Gallery core utility — pure, unit-tested.
// Brick counts including mortar joints and wastage allowance.
export const wallAreaM2 = (lengthM, heightM, openingsM2 = 0) => lengthM * heightM - openingsM2;
export const bricksPerM2 = (brickLengthM, brickHeightM, mortarM = 0.01) =>
  1 / ((brickLengthM + mortarM) * (brickHeightM + mortarM));
export const bricksNeeded = (areaM2, brickLengthM, brickHeightM, mortarM = 0.01, wastage = 0.05) =>
  Math.ceil(areaM2 * bricksPerM2(brickLengthM, brickHeightM, mortarM) * (1 + wastage));
