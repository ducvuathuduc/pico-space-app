// PicoSpace Gallery core utility — pure, unit-tested.
// HyperLogLog estimator from register values (m = 2^p registers).
export const hllAlpha = (m) => m===16?0.673:m===32?0.697:m===64?0.709:0.7213/(1+1.079/m);
export const hllEstimate = (registers) => {
  const m=registers.length;
  const sum=registers.reduce((s,r)=>s+Math.pow(2,-r),0);
  let est=hllAlpha(m)*m*m/sum;
  // Small-range correction (linear counting) when many registers are zero.
  const zeros=registers.filter(r=>r===0).length;
  if (est<=2.5*m && zeros>0) est=m*Math.log(m/zeros);
  return est;
};
// Relative standard error approx 1.04/sqrt(m).
export const hllStdError = (m) => 1.04/Math.sqrt(m);
