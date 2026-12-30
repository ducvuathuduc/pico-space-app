// PicoSpace Gallery core utility — pure, unit-tested.
// Two-asset portfolio variance/volatility and minimum-variance weight.
export const portfolioVariance = (w, var1, var2, covariance) =>
  w*w*var1+(1-w)*(1-w)*var2+2*w*(1-w)*covariance;
export const portfolioVolatility = (w, sd1, sd2, correlation) =>
  Math.sqrt(portfolioVariance(w,sd1*sd1,sd2*sd2,correlation*sd1*sd2));
// Weight of asset 1 that minimises variance (unconstrained).
export const minVarianceWeight = (var1, var2, covariance) =>
  (var2-covariance)/(var1+var2-2*covariance);
