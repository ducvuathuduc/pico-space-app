// PicoSpace Gallery core utility — pure, unit-tested.
// RL time constant tau=L/R; inductor current rise I(t)=Iinf*(1-exp(-t/tau)).
export const rlTimeConstant=(l,r)=>l/r;
export const inductorCurrentRise=(iInf,t,tau)=>iInf*(1-Math.exp(-t/tau));
export const inductorEnergy=(l,i)=>0.5*l*i*i;
