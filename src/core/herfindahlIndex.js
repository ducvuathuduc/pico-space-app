// PicoSpace Gallery core utility — pure, unit-tested.
// HHI = sum of squared market shares (shares as fractions 0..1).
export const herfindahlIndex = (shares) =>
  shares.reduce((s, x) => s + x * x, 0);
// Effective number of equal-sized competitors, 1 / HHI.
export const effectiveCompetitors = (shares) => 1 / herfindahlIndex(shares);
// US DOJ bands on the 0..10000 scale.
export const concentrationBand = (shares) => {
  const hhi = herfindahlIndex(shares) * 10000;
  return hhi < 1500 ? 'unconcentrated' : hhi <= 2500 ? 'moderate' : 'highly concentrated';
};
