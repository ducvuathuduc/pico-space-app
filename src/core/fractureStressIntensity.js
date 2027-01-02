// PicoSpace Gallery core utility — pure, unit-tested.
// Mode-I stress intensity K=Y*sigma*sqrt(pi*a); critical crack size from K_IC.
export const stressIntensityK=(y,sigma,a)=>y*sigma*Math.sqrt(Math.PI*a);
export const criticalCrackSize=(kic,y,sigma)=>(kic/(y*sigma))**2/Math.PI;
