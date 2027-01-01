// PicoSpace Gallery core utility — pure, unit-tested.
// Threshold immune fraction 1 - 1/R0; effective R falls linearly with the
 // immune fraction; imperfect vaccines need proportionally higher coverage.
export const herdImmunityThreshold=(r0)=>1-1/r0;
export const effectiveReproductionNumber=(r0,immuneFraction)=>r0*(1-immuneFraction);
export const criticalVaccinationCoverage=(r0,vaccineEfficacy)=>
  herdImmunityThreshold(r0)/vaccineEfficacy;
