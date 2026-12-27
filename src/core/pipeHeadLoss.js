// PicoSpace Gallery core utility — pure, unit-tested.
// Darcy-Weisbach and Hazen-Williams pipe head loss (SI).
export const flowVelocityMs = (flowM3s, diameterM) => flowM3s / (Math.PI * diameterM ** 2 / 4);
export const darcyHeadLossM = (frictionFactor, lengthM, diameterM, velocityMs, g = 9.81) =>
  frictionFactor * (lengthM / diameterM) * velocityMs ** 2 / (2 * g);
export const hazenWilliamsHeadLossM = (lengthM, flowM3s, coefficientC, diameterM) =>
  10.67 * lengthM * flowM3s ** 1.852 / (coefficientC ** 1.852 * diameterM ** 4.87);
