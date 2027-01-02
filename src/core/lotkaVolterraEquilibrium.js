// PicoSpace Gallery core utility — pure, unit-tested.
// Lotka-Volterra equilibria: prey*=d/(beta*delta), predator*=alpha/beta.
export const lvPreyEquilibrium=(d,beta,delta)=>d/(beta*delta);
export const lvPredatorEquilibrium=(alpha,beta)=>alpha/beta;
