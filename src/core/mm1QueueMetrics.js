// PicoSpace Gallery core utility — pure, unit-tested.
// M/M/1: rho=lambda/mu, L=rho/(1-rho), W=1/(mu-lambda), Wq=rho/(mu-lambda).
export const mm1Utilization=(lambda,mu)=>lambda/mu;
export const mm1MeanInSystem=(lambda,mu)=>{const r=lambda/mu;return r/(1-r);};
export const mm1MeanWaitQueue=(lambda,mu)=>(lambda/mu)/(mu-lambda);
