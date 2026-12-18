// Vertical/horizontal FOV conversion for desktop fallback camera.
export function horizontalFov(verticalDeg,aspect){
  const v=verticalDeg*Math.PI/180;
  return +(2*Math.atan(Math.tan(v/2)*aspect)*180/Math.PI).toFixed(2);
}
export function clampFov(deg,{min=50,max=110}={}){
  if(!Number.isFinite(deg))return 75;
  return Math.min(max,Math.max(min,deg));
}
