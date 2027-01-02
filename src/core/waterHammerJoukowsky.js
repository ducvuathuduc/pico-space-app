// PicoSpace Gallery core utility — pure, unit-tested.
// Joukowsky surge dP=rho*a*dV; wave speed in elastic pipe a=a0/sqrt(1+(K/E)(D/t)).
export const joukowskySurge=(rho,a,dv)=>rho*a*dv;
export const pipeWaveSpeed=(a0,bulkK,modulusE,d,t)=>a0/Math.sqrt(1+(bulkK/modulusE)*(d/t));
