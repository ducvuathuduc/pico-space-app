// PicoSpace Gallery core utility — pure, unit-tested.
// IRR by bisection on NPV over periodic cash flows (first flow at t=0).
export const npvAtRate = (cashFlows, rate) =>
  cashFlows.reduce((s,cf,t)=>s+cf/Math.pow(1+rate,t),0);
export const internalRateReturn = (cashFlows, lo=-0.99, hi=10) => {
  let flo=npvAtRate(cashFlows,lo), fhi=npvAtRate(cashFlows,hi);
  if(flo*fhi>0) throw new RangeError('no sign change: IRR not bracketed');
  for(let i=0;i<200;i++){
    const mid=(lo+hi)/2, fm=npvAtRate(cashFlows,mid);
    if(Math.abs(fm)<1e-10) return mid;
    if(flo*fm<0){hi=mid;fhi=fm;}else{lo=mid;flo=fm;}
  }
  return (lo+hi)/2;
};
