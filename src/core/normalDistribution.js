// PicoSpace Gallery core utility — pure, unit-tested.
// Normal distribution PDF/CDF (Abramowitz-Stegun erf approx).
export function normalPdf(x,mean=0,sd=1){const z=(x-mean)/sd;return Math.exp(-0.5*z*z)/(sd*Math.sqrt(2*Math.PI));}
export function erfApprox(x){const s=x<0?-1:1,ax=Math.abs(x);const t=1/(1+0.3275911*ax);
const y=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-ax*ax);return s*y;}
export function normalCdf(x,mean=0,sd=1){return 0.5*(1+erfApprox((x-mean)/(sd*Math.sqrt(2))));}
