// PicoSpace Gallery core utility — pure, unit-tested.
// Beta = Cov(asset, market)/Var(market); CAPM expected return.
export const betaCoefficient = (covariance, marketVariance) => covariance/marketVariance;
export const capmExpectedReturn = (riskFree, beta, marketReturn) =>
  riskFree+beta*(marketReturn-riskFree);
// Sample covariance/variance helpers (population form, consistent ratio).
export const covariance = (xs, ys) => {
  const mx=xs.reduce((a,b)=>a+b,0)/xs.length;
  const my=ys.reduce((a,b)=>a+b,0)/ys.length;
  return xs.reduce((s,x,i)=>s+(x-mx)*(ys[i]-my),0)/xs.length;
};
export const variance = (xs) => covariance(xs,xs);
