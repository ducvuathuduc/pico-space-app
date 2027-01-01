// PicoSpace Gallery core utility — pure, unit-tested.
// Strain-gauge bridge output ratio Vout/Vex vs gauge factor GF and strain e.
 // Quarter bridge is exact (nonlinear); half/full are the standard linear forms.
export const quarterBridgeRatio=(gaugeFactor,strain)=>{
  const x=gaugeFactor*strain;
  return x/(4+2*x);
};
export const halfBridgeRatio=(gaugeFactor,strain)=>gaugeFactor*strain/2;
export const fullBridgeRatio=(gaugeFactor,strain)=>gaugeFactor*strain;
export const strainFromQuarterBridgeRatio=(ratio,gaugeFactor)=>
  (4*ratio/(1-2*ratio))/gaugeFactor;
