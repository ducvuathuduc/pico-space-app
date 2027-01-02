// PicoSpace Gallery core utility — pure, unit-tested.
// Bi=h*Lc/k (lumped valid Bi<0.1); Fo=alpha*t/Lc^2 transient conduction.
export const biotNumber=(h,lc,k)=>h*lc/k;
export const fourierNumber=(alpha,t,lc)=>alpha*t/(lc*lc);
export const lumpedCapacitanceValid=(h,lc,k)=>biotNumber(h,lc,k)<0.1?1:0;
