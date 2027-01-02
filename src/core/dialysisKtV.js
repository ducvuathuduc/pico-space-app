// PicoSpace Gallery core utility — pure, unit-tested.
// Daugirdas Kt/V = -ln(R-0.008t)+(4-3.5R)*UF/W; urea reduction ratio.
export const daugirdasKtV=(r,tHours,uf,weight)=>-Math.log(r-0.008*tHours)+(4-3.5*r)*uf/weight;
export const ureaReductionRatio=(pre,post)=>1-post/pre;
