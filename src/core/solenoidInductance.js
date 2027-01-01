// PicoSpace Gallery core utility — pure, unit-tested.
// Long solenoid: B = mu0 n I inside, L = mu0 N^2 A / l, stored energy L I^2 / 2.
export const MU0=4*Math.PI*1e-7;
export const solenoidInductanceH=(turns,areaM2,lengthM)=>MU0*turns*turns*areaM2/lengthM;
export const solenoidFieldT=(turns,lengthM,currentA)=>MU0*(turns/lengthM)*currentA;
export const inductorStoredEnergyJ=(inductanceH,currentA)=>0.5*inductanceH*currentA*currentA;
