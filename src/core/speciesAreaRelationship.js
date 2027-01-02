// PicoSpace Gallery core utility — pure, unit-tested.
// Species-area S=c*A^z; doubling area multiplies species by 2^z.
export const speciesArea=(c,a,z)=>c*a**z;
export const speciesAreaRatio=(a1,a2,z)=>(a2/a1)**z;
