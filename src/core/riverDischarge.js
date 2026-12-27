// PicoSpace Gallery core utility — pure, unit-tested.
// Open-channel discharge Q = A * v and Manning's equation (SI).
const pos = (x, n) => { if (!(x > 0)) throw new RangeError(`${n} must be > 0`); return x; };
export const discharge = (areaM2, velocityMs) => pos(areaM2, 'areaM2') * velocityMs;
export const manningVelocity = (roughnessN, hydraulicRadiusM, slope) =>
  (1 / pos(roughnessN, 'roughnessN')) * pos(hydraulicRadiusM, 'hydraulicRadiusM') ** (2 / 3) * Math.sqrt(pos(slope, 'slope'));
export const trapezoidArea = (bottomWidthM, depthM, sideSlope) =>
  (bottomWidthM + sideSlope * depthM) * depthM;
export const meanVelocity = (dischargeM3s, areaM2) => dischargeM3s / pos(areaM2, 'areaM2');
