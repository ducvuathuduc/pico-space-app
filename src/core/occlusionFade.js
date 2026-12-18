// Label fade: full opacity near, fading out beyond the far distance.
export function fadeOpacity(distance,{near=8,far=18}={}){
  if(!(far>near))throw new RangeError('far must exceed near');
  if(!Number.isFinite(distance)||distance<=near)return 1;
  if(distance>=far)return 0;
  return +((far-distance)/(far-near)).toFixed(3);
}
