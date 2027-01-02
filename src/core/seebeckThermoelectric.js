// PicoSpace Gallery core utility — pure, unit-tested.
// Seebeck voltage V=S*dT; figure of merit ZT=S^2*sigma*T/kappa; max efficiency factor.
export const seebeckVoltage=(s,dt)=>s*dt;
export const thermoelectricZT=(s,sigma,t,kappa)=>s*s*sigma*t/kappa;
export const peltierHeatRate=(s,t,current)=>s*t*current;
