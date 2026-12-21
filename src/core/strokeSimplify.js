// PicoSpace Gallery core utility — pure, unit-tested.
// Ramer-Douglas-Peucker simplification for freehand annotation strokes
// drawn on exhibits, so shared whiteboards sync compact polylines.
function perpDistance(p,a,b) {
  const dx=b[0]-a[0], dy=b[1]-a[1];
  const len=Math.hypot(dx,dy);
  if (len===0) return Math.hypot(p[0]-a[0],p[1]-a[1]);
  return Math.abs(dy*p[0]-dx*p[1]+b[0]*a[1]-b[1]*a[0])/len;
}
export function simplifyStroke(points, epsilon=0.01) {
  if (points.length<=2) return [...points];
  const first=points[0], last=points[points.length-1];
  let maxD=0, idx=0;
  for (let i=1;i<points.length-1;i++) {
    const d=perpDistance(points[i],first,last);
    if (d>maxD) { maxD=d; idx=i; }
  }
  if (maxD<=epsilon) return [first,last];
  const left=simplifyStroke(points.slice(0,idx+1),epsilon);
  const right=simplifyStroke(points.slice(idx),epsilon);
  return [...left.slice(0,-1),...right];
}
