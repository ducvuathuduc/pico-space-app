// Stroke-dash geometry for a circular progress ring (tour / dwell indicator).
export function ringGeometry(progress,radius=20){
  const p=Math.min(1,Math.max(0,Number.isFinite(progress)?progress:0));
  const circumference=+(2*Math.PI*radius).toFixed(3);
  return {circumference,dashOffset:+((1-p)*circumference).toFixed(3),percent:Math.round(p*100)};
}
