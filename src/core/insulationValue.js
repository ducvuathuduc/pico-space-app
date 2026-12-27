// PicoSpace Gallery core utility — pure, unit-tested.
// Thermal resistance of layered building assemblies.
export const rValue = (thicknessM, conductivityWmK) => {
  if (!(conductivityWmK > 0)) throw new RangeError('conductivity must be > 0');
  return thicknessM / conductivityWmK;
};
export const totalRValue = (layers) => layers.reduce((a, b) => a + b, 0);
export const uValue = (layers) => 1 / totalRValue(layers);
export const heatFluxWm2 = (u, deltaTK) => u * deltaTK;
export const requiredThicknessM = (targetR, conductivityWmK) => targetR * conductivityWmK;
