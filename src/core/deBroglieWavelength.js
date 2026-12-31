// PicoSpace Gallery core utility — pure, unit-tested.
// de Broglie wavelength lambda = h/p = h/(m*v).
export const PLANCK=6.62607015e-34;
export const wavelengthFromMomentum=(momentum)=>PLANCK/momentum;
export const wavelengthFromVelocity=(massKg,velocityMs)=>PLANCK/(massKg*velocityMs);
export const momentumFromWavelength=(wavelengthM)=>PLANCK/wavelengthM;
