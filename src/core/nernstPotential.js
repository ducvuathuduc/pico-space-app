// PicoSpace Gallery core utility — pure, unit-tested.
// E = E0 - (0.059157/n) log10(Q) at 25 C.
export const NERNST_COEFF_25C=0.059157;
export const cellPotentialV=(standardV,electrons,reactionQuotient)=>
  standardV-(NERNST_COEFF_25C/electrons)*Math.log10(reactionQuotient);
export const standardPotentialFromEquilibrium=(electrons,equilibriumConstant)=>
  (NERNST_COEFF_25C/electrons)*Math.log10(equilibriumConstant);
