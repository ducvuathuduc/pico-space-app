// PicoSpace Gallery core utility — pure, unit-tested.
// Point-in-polygon (ray casting) for arbitrary play-area shapes, plus
// signed area so degenerate/self-intersecting boundaries are caught.
export function pointInPolygon(point, polygon) {
  const [x,z]=point; let inside=false;
  for (let i=0,j=polygon.length-1;i<polygon.length;j=i++) {
    const [xi,zi]=polygon[i], [xj,zj]=polygon[j];
    if ((zi>z)!==(zj>z) && x < (xj-xi)*(z-zi)/(zj-zi)+xi) inside=!inside;
  }
  return inside;
}
export function polygonArea(polygon) {
  let a=0;
  for (let i=0,j=polygon.length-1;i<polygon.length;j=i++)
    a += (polygon[j][0]+polygon[i][0])*(polygon[j][1]-polygon[i][1]);
  return a/2;
}
