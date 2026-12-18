// Play-area boundary: signed distance to a circular guardian, warning band.
export function boundaryState(x,z,{radius=5,warnBand=0.6}={}){
  const dist=Math.hypot(x,z);const margin=+(radius-dist).toFixed(3);
  return {inside:dist<=radius,margin,warning:margin<warnBand};
}
