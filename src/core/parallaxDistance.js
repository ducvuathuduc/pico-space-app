// PicoSpace Gallery core utility — pure, unit-tested.
// Distance (parsecs) = 1 / parallax (arcseconds).
export const parsecsFromParallax = (arcsec) => {
  if (!(arcsec > 0)) throw new RangeError('parallax must be > 0');
  return 1 / arcsec;
};
export const lightYearsFromParsecs = (pc) => pc * 3.26156;
export const parsecsFromLightYears = (ly) => ly / 3.26156;
export const parallaxFromParsecs = (pc) => 1 / pc;
