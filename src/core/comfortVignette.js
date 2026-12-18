// Comfort vignette: narrows peripheral view while moving to cut motion sickness.
export function vignetteStrength(speed,{startSpeed=0.5,maxSpeed=3,maxStrength=0.85}={}){
  if(!(maxSpeed>startSpeed))throw new RangeError('maxSpeed must exceed startSpeed');
  if(!Number.isFinite(speed)||speed<=startSpeed)return 0;
  const t=Math.min(1,(speed-startSpeed)/(maxSpeed-startSpeed));
  return +(t*maxStrength).toFixed(4);
}
export function vignetteRadius(strength){return +(1-Math.min(1,Math.max(0,strength))*0.55).toFixed(4);}
