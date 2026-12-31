// PicoSpace Gallery core utility — pure, unit-tested.
// GM = KB + BM - KG, with BM = waterplane inertia / displaced volume.
// Positive GM means initial stability; righting arm approx GM*sin(heel).
export const bmFromInertia=(waterplaneInertiaM4,displacedVolumeM3)=>
  waterplaneInertiaM4/displacedVolumeM3;
export const metacentricHeightM=(kbM,bmM,kgM)=>kbM+bmM-kgM;
export const rightingArmM=(gmM,heelDeg)=>gmM*Math.sin(heelDeg*Math.PI/180);
export const isStable=(gmM)=>gmM>0;
