// PicoSpace Gallery core utility — pure, unit-tested.
// Normal-approx confidence interval for a sample mean.
export function meanCi(samples,z=1.96){const n=samples.length;if(!n)return{mean:0,low:0,high:0,margin:0};
const mean=samples.reduce((a,b)=>a+b,0)/n;
const sd=n>1?Math.sqrt(samples.reduce((s,x)=>s+(x-mean)**2,0)/(n-1)):0;
const margin=z*sd/Math.sqrt(n);return{mean,low:mean-margin,high:mean+margin,margin};}
export function proportionCi(successes,n,z=1.96){if(!n)return{mean:0,low:0,high:0,margin:0};
const p=successes/n,margin=z*Math.sqrt(p*(1-p)/n);
return{mean:p,low:Math.max(0,p-margin),high:Math.min(1,p+margin),margin};}
