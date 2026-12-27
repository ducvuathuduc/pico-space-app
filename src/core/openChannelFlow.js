// PicoSpace Gallery core utility — pure, unit-tested.
// Manning discharge and Froude number for open channels.
export const hydraulicRadiusM = (areaM2, wettedPerimeterM) => areaM2 / wettedPerimeterM;
export const manningDischargeM3s = (roughnessN, areaM2, hydraulicRadius, slope) =>
  (1 / roughnessN) * areaM2 * hydraulicRadius ** (2 / 3) * Math.sqrt(slope);
export const froudeNumber = (velocityMs, hydraulicDepthM, g = 9.81) =>
  velocityMs / Math.sqrt(g * hydraulicDepthM);
export const flowRegime = (froude) => (froude < 1 ? 'subcritical' : froude > 1 ? 'supercritical' : 'critical');
