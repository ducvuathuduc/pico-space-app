// PicoSpace Gallery core utility — pure, unit-tested.
// Fixed-rate loan payment and interest.
export function monthlyPayment(principal,annualRatePct,months){const r=annualRatePct/1200;return r===0?principal/months:principal*r/(1-Math.pow(1+r,-months));}
export const totalInterest=(p,rate,months)=>monthlyPayment(p,rate,months)*months-p;
