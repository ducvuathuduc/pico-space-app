// PicoSpace Gallery core utility — pure, unit-tested.
const G0 = 9.80665;
// Delta-v (m/s) from specific impulse (s) and initial/final mass.
export const deltaV = (ispSec, initialMass, finalMass) => {
  if (!(ispSec > 0 && initialMass > finalMass && finalMass > 0)) throw new RangeError('need isp > 0 and m0 > mf > 0');
  return ispSec * G0 * Math.log(initialMass / finalMass);
};
export const massRatioForDeltaV = (ispSec, dvMs) => Math.exp(dvMs / (ispSec * G0));
export const propellantFraction = (ispSec, dvMs) => 1 - 1 / massRatioForDeltaV(ispSec, dvMs);
