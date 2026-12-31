// PicoSpace Gallery core utility — pure, unit-tested.
// Raoult's law: P_solution = x_solvent * P_pure_solvent.
export const moleFraction=(molesPart,molesTotal)=>molesPart/molesTotal;
export const solutionVaporPressure=(solventMoleFraction,purePressure)=>
  solventMoleFraction*purePressure;
export const vaporPressureLowering=(soluteMoleFraction,purePressure)=>
  soluteMoleFraction*purePressure;
