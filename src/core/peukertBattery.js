// PicoSpace Gallery core utility — pure, unit-tested.
// Peukert: t = H (C/(I H))^k where C is rated Ah at H-hour rate, k exponent.
export const peukertHours = (ratedAh, ratedHours, currentA, k=1.2) =>
  ratedHours*Math.pow(ratedAh/(currentA*ratedHours),k);
// Effective capacity delivered at that current (Ah).
export const effectiveAh = (ratedAh, ratedHours, currentA, k=1.2) =>
  currentA*peukertHours(ratedAh,ratedHours,currentA,k);
