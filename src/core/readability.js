// Readability (pure logic): angular-size based panel text scale so labels
// stay legible at headset distance without growing unbounded up close.
export function textScaleForDistance(distanceM,{base=1,referenceM=2,min=.8,max=2}={}){
  if(!Number.isFinite(distanceM)||distanceM<=0) return max;
  return Math.min(max,Math.max(min,base*distanceM/referenceM));}
export function panelWidthForText(text,{charWidth=.055,min=.6,max=1.6}={}){
  const longest=Math.max(0,...String(text??'').split('\n').map(l=>l.length));
  return Math.min(max,Math.max(min,longest*charWidth));}
export function isReadable(distanceM,fontHeightM,minArcmin=16){
  if(!(distanceM>0)||!(fontHeightM>0)) return false;
  const arcmin=2*Math.atan(fontHeightM/2/distanceM)*180/Math.PI*60;
  return arcmin>=minArcmin;}
