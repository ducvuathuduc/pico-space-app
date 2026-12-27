// PicoSpace Gallery core utility — pure, unit-tested.
// All distances in mm. H = f^2 / (N * c) + f.
export const hyperfocalMm = (focalMm, fNumber, circleMm = 0.029) =>
  focalMm ** 2 / (fNumber * circleMm) + focalMm;
export const dofLimitsMm = (focalMm, fNumber, focusMm, circleMm = 0.029) => {
  const H = hyperfocalMm(focalMm, fNumber, circleMm);
  const near = (focusMm * (H - focalMm)) / (H + focusMm - 2 * focalMm);
  const far = focusMm >= H ? Infinity : (focusMm * (H - focalMm)) / (H - focusMm);
  return { nearMm: near, farMm: far, totalMm: far - near };
};
