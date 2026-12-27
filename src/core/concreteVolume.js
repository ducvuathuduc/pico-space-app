// PicoSpace Gallery core utility — pure, unit-tested.
// Concrete slab volume, dry-volume factor and mix proportions.
export const slabVolumeM3 = (lengthM, widthM, thicknessM) => lengthM * widthM * thicknessM;
export const dryVolumeM3 = (wetVolumeM3, factor = 1.54) => wetVolumeM3 * factor;
export const bagsNeeded = (volumeM3, yieldPerBagM3) => {
  if (!(yieldPerBagM3 > 0)) throw new RangeError('yieldPerBagM3 must be > 0');
  return Math.ceil(volumeM3 / yieldPerBagM3);
};
export const mixFractions = (cement, sand, aggregate) => {
  const total = cement + sand + aggregate;
  return { cement: cement / total, sand: sand / total, aggregate: aggregate / total };
};
