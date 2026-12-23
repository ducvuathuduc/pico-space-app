// PicoSpace Gallery core utility — pure, unit-tested.
// Binomial PMF/CDF via log-factorials for stability.
const logFact=(n)=>{let s=0;for(let i=2;i<=n;i++)s+=Math.log(i);return s;};
export function binomialPmf(k,n,p){if(k<0||k>n)return 0;
return Math.exp(logFact(n)-logFact(k)-logFact(n-k)+k*Math.log(p)+(n-k)*Math.log(1-p));}
export function binomialCdf(k,n,p){let s=0;for(let i=0;i<=k;i++)s+=binomialPmf(i,n,p);return s;}
export function binomialMean(n,p){return n*p;}
