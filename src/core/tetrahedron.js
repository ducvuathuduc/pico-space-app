// PicoSpace Gallery core utility — pure, unit-tested.
// Signed tetrahedron volume via the scalar triple product.
const sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y,z:a.z-b.z});
export function tetraVolume(a,b,c,d){const u=sub(b,a),v=sub(c,a),w=sub(d,a);
return (u.x*(v.y*w.z-v.z*w.y)-u.y*(v.x*w.z-v.z*w.x)+u.z*(v.x*w.y-v.y*w.x))/6;}
export function tetraCentroid(a,b,c,d){return{x:(a.x+b.x+c.x+d.x)/4,y:(a.y+b.y+c.y+d.y)/4,z:(a.z+b.z+c.z+d.z)/4};}
