// Ambient particle budget per quality tier, scaled by device pixel ratio cap.
export const PARTICLE_TIERS={low:0,medium:400,high:1200,ultra:3000};
export function particleCount(tier,{enabled=true}={}){
  if(!enabled)return 0;
  return PARTICLE_TIERS[tier]??PARTICLE_TIERS.medium;
}
export function particleCountForFps(fps,base=1200){
  if(fps>=72)return base;if(fps>=50)return Math.round(base/2);
  if(fps>=30)return Math.round(base/4);return 0;
}
