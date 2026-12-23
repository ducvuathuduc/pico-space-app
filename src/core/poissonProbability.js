// PicoSpace Gallery core utility — pure, unit-tested.
// Poisson PMF/CDF for visitor arrival modelling.
export function poissonPmf(k,lambda){if(k<0)return 0;let logFact=0;for(let i=2;i<=k;i++)logFact+=Math.log(i);
return Math.exp(-lambda+k*Math.log(lambda)-logFact);}
export function poissonCdf(k,lambda){let s=0;for(let i=0;i<=k;i++)s+=poissonPmf(i,lambda);return s;}
