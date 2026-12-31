// PicoSpace Gallery core utility — pure, unit-tested.
// Einstein photoelectric equation: Kmax = hf - phi (energies in eV).
export const HC_EV_NM=1239.84198;
export const maxKineticEnergyEv=(photonEv,workFunctionEv)=>
  Math.max(0,photonEv-workFunctionEv);
export const thresholdWavelengthNm=(workFunctionEv)=>HC_EV_NM/workFunctionEv;
export const photonEnergyEv=(wavelengthNm)=>HC_EV_NM/wavelengthNm;
export const emitsElectrons=(photonEv,workFunctionEv)=>photonEv>workFunctionEv;
