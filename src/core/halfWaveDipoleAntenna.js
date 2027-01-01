// PicoSpace Gallery core utility — pure, unit-tested.
// Centre-fed dipole is ~lambda/2 long (times velocity factor); monopole lambda/4.
export const DIPOLE_RADIATION_RESISTANCE_OHM=73.1;
export const dipoleLengthM=(frequencyHz,velocityFactor=0.95)=>
  velocityFactor*299792458/(2*frequencyHz);
export const monopoleLengthM=(frequencyHz,velocityFactor=0.95)=>
  velocityFactor*299792458/(4*frequencyHz);
export const resonantFrequencyHz=(dipoleLengthMValue,velocityFactor=0.95)=>
  velocityFactor*299792458/(2*dipoleLengthMValue);
