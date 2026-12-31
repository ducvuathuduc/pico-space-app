// PicoSpace Gallery core utility — pure, unit-tested.
// Open pipe: f_n = n c/(2L). Closed pipe: odd harmonics (2n-1) c/(4L).
export const openPipeFrequencyHz=(n,lengthM,speedMs=343)=>n*speedMs/(2*lengthM);
export const closedPipeFrequencyHz=(n,lengthM,speedMs=343)=>
  (2*n-1)*speedMs/(4*lengthM);
export const openPipeLengthM=(fundamentalHz,speedMs=343)=>speedMs/(2*fundamentalHz);
