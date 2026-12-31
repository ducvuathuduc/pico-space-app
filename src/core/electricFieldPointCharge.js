// PicoSpace Gallery core utility — pure, unit-tested.
// E = kQ/r^2 and V = kQ/r for a point charge.
export const COULOMB_K=8.987551787e9;
export const electricFieldVm=(chargeC,distanceM)=>
  COULOMB_K*chargeC/(distanceM*distanceM);
export const electricPotentialV=(chargeC,distanceM)=>
  COULOMB_K*chargeC/distanceM;
export const forceOnChargeN=(chargeC,fieldVm)=>chargeC*fieldVm;
