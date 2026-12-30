// PicoSpace Gallery core utility — pure, unit-tested.
// Orifice flow Q = Cd A sqrt(2 dP / rho).
export const orificeFlowM3s = (dischargeCoeff, areaM2, deltaPressurePa, densityKgm3=1000) =>
  dischargeCoeff*areaM2*Math.sqrt(2*deltaPressurePa/densityKgm3);
// Torricelli jet velocity from a head h: v = sqrt(2 g h).
export const torricelliVelocityMs = (headM, g=9.80665) => Math.sqrt(2*g*headM);
export const circleAreaM2 = (diameterM) => Math.PI*diameterM*diameterM/4;
