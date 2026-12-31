// PicoSpace Gallery core utility — pure, unit-tested.
// Mass deposited m = I t M / (n F), F = 96485 C/mol of electrons.
export const FARADAY=96485.33212;
export const molesElectrons=(currentA,timeS)=>currentA*timeS/FARADAY;
export const massDepositedG=(currentA,timeS,molarMassG,electronsPerIon)=>
  currentA*timeS*molarMassG/(electronsPerIon*FARADAY);
export const chargeForMassC=(massG,molarMassG,electronsPerIon)=>
  massG/molarMassG*electronsPerIon*FARADAY;
