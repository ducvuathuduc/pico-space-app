// PicoSpace Gallery core utility — pure, unit-tested.
// Carbon-14 half-life 5730 years: fraction remaining f = 2^(-age/5730).
export const C14_HALF_LIFE_YEARS=5730;
export const remainingFraction=(ageYears)=>
  Math.pow(0.5,ageYears/C14_HALF_LIFE_YEARS);
export const ageFromFraction=(fraction)=>{
  if(fraction<=0||fraction>1) throw new RangeError('fraction must be in (0,1]');
  return -C14_HALF_LIFE_YEARS*Math.log(fraction)/Math.LN2;
};
