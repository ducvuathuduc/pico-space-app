// Level-of-detail picker; hysteresis stops flicker at threshold boundaries.
export function lodForDistance(distance,thresholds=[6,12,24]){
  if(!Number.isFinite(distance)||distance<0)return thresholds.length;
  let lod=0;while(lod<thresholds.length&&distance>thresholds[lod])lod++;return lod;
}
export function lodWithHysteresis(distance,current,thresholds=[6,12,24],band=0.75){
  const raw=lodForDistance(distance,thresholds);
  if(raw===current)return current;
  if(raw>current)return distance>thresholds[current]+band?raw:current;
  return distance<thresholds[raw]-band?raw:current;
}
