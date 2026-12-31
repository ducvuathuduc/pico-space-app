// PicoSpace Gallery core utility — pure, unit-tested.
// Allele frequencies p + q = 1; genotypes p^2, 2pq, q^2.
export const genotypeFrequencies=(p)=>{
  const q=1-p;
  return {AA:p*p,Aa:2*p*q,aa:q*q};
};
export const alleleFrequency=(countAA,countAa,countaa)=>
  (2*countAA+countAa)/(2*(countAA+countAa+countaa));
export const carrierFrequency=(p)=>2*p*(1-p);
