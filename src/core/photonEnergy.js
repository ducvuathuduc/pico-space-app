// PicoSpace Gallery core utility — pure, unit-tested.
// Photon energy, frequency, wavelength and eV.
export const PLANCK=6.62607015e-34;
export const LIGHT_SPEED=299792458;
export const EV_JOULES=1.602176634e-19;
export const photonEnergy=(freqHz)=>PLANCK*freqHz;
export const photonEnergyFromWavelength=(wavelengthM)=>PLANCK*LIGHT_SPEED/wavelengthM;
export const joulesToEv=(j)=>j/EV_JOULES;
export const wavelengthFromEnergy=(j)=>PLANCK*LIGHT_SPEED/j;
