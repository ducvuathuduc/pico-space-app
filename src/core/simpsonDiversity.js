// PicoSpace Gallery core utility — pure, unit-tested.
// Simpson diversity 1 - sum(p_i^2); inverse Simpson 1 / sum(p_i^2).
const proportions=(counts)=>{
  const total=counts.reduce((a,b)=>a+b,0);
  return counts.map((c)=>c/total);
};
export const simpsonIndex=(counts)=>
  1-proportions(counts).reduce((a,p)=>a+p*p,0);
export const inverseSimpson=(counts)=>
  1/proportions(counts).reduce((a,p)=>a+p*p,0);
