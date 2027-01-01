// PicoSpace Gallery core utility — pure, unit-tested.
// Rectangular-channel hydraulic jump: y2/y1 from momentum, head loss from energy.
export const GRAVITY=9.81;
export const froudeNumber=(velocityMS,depthM)=>velocityMS/Math.sqrt(GRAVITY*depthM);
export const sequentDepthM=(upstreamDepthM,upstreamFroude)=>
  upstreamDepthM/2*(Math.sqrt(1+8*upstreamFroude**2)-1);
export const hydraulicJumpEnergyLossM=(y1M,y2M)=>(y2M-y1M)**3/(4*y1M*y2M);
