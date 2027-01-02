// PicoSpace Gallery core utility — pure, unit-tested.
// Relativistic Doppler: f_obs = f_src*sqrt((1-beta)/(1+beta)) receding; redshift z.
export const dopplerObservedFreq=(f,beta)=>f*Math.sqrt((1-beta)/(1+beta));
export const redshiftFromBeta=(beta)=>Math.sqrt((1+beta)/(1-beta))-1;
export const betaFromRedshift=(z)=>((1+z)**2-1)/((1+z)**2+1);
