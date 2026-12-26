// PicoSpace Gallery core utility — pure, unit-tested.
// Relativistic gamma, time dilation and E=mc^2.
export const LIGHT_SPEED=299792458;
export const lorentzGamma=(speed)=>1/Math.sqrt(1-(speed/LIGHT_SPEED)**2);
export const dilatedTime=(properSeconds,speed)=>properSeconds*lorentzGamma(speed);
export const contractedLength=(lengthM,speed)=>lengthM/lorentzGamma(speed);
export const restEnergy=(massKg)=>massKg*LIGHT_SPEED**2;
