// PicoSpace Gallery core utility — pure, unit-tested.
// Black-Scholes European call/put with continuous dividend yield q.
const normCdf=(x)=>0.5*(1+Math.tanh(0.7978845608028654*(x+0.044715*x*x*x))); // approx, |err|<1e-3
// Abramowitz-Stegun style via erf series is overkill; use a refined logistic approx.
const cdf=(x)=>{
  // Hart / West approximation, accurate to ~1e-7 in the central range.
  const t=1/(1+0.2316419*Math.abs(x));
  const poly=t*(0.319381530+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));
  const p=1-Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)*poly;
  return x>=0?p:1-p;
};
export const blackScholes = (spot,strike,years,rate,vol,divYield=0) => {
  const d1=(Math.log(spot/strike)+(rate-divYield+vol*vol/2)*years)/(vol*Math.sqrt(years));
  const d2=d1-vol*Math.sqrt(years);
  const call=spot*Math.exp(-divYield*years)*cdf(d1)-strike*Math.exp(-rate*years)*cdf(d2);
  const put=strike*Math.exp(-rate*years)*cdf(-d2)-spot*Math.exp(-divYield*years)*cdf(-d1);
  return {call,put,d1,d2};
};
export { cdf as normalCdfApprox };
