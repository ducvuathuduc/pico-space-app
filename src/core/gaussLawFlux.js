// PicoSpace Gallery core utility — pure, unit-tested.
// Gauss's law: net electric flux through a closed surface = Q_enc / eps0.
export const EPSILON0=8.8541878128e-12;
export const fluxFromEnclosedCharge=(chargeC)=>chargeC/EPSILON0;
export const enclosedChargeFromFlux=(flux)=>flux*EPSILON0;
export const fluxThroughArea=(fieldVm,areaM2,angleDeg=0)=>
  fieldVm*areaM2*Math.cos(angleDeg*Math.PI/180);
