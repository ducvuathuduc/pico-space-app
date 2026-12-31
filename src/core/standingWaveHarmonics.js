// PicoSpace Gallery core utility — pure, unit-tested.
// String fixed at both ends: f_n = n/(2L) * sqrt(T/mu), lambda_n = 2L/n.
export const harmonicFrequencyHz=(n,lengthM,tensionN,linearDensityKgM)=>
  n/(2*lengthM)*Math.sqrt(tensionN/linearDensityKgM);
export const harmonicWavelengthM=(n,lengthM)=>2*lengthM/n;
export const waveSpeedMs=(tensionN,linearDensityKgM)=>
  Math.sqrt(tensionN/linearDensityKgM);
