// PicoSpace Gallery core utility — pure, unit-tested.
// AB salt: Ksp = s^2. AB2 salt: Ksp = 4 s^3 (s = molar solubility).
export const solubilityAB=(ksp)=>Math.sqrt(ksp);
export const solubilityAB2=(ksp)=>Math.cbrt(ksp/4);
export const kspFromSolubilityAB=(s)=>s*s;
export const kspFromSolubilityAB2=(s)=>4*s*s*s;
