// PicoSpace Gallery core utility — pure, unit-tested.
// Thin film: optical path 2*n*t; constructive when 2nt = m*lambda (no phase flip).
export const thinFilmOpticalPath=(n,t)=>2*n*t;
export const thinFilmOrder=(n,t,lambda)=>2*n*t/lambda;
export const minThicknessConstructive=(n,lambda)=>lambda/(2*n);
