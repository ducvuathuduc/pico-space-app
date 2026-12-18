// Dependency-free vec3 helpers shared by core placement math.
export const add=(a,b)=>({x:a.x+b.x,y:a.y+b.y,z:a.z+b.z});
export const sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y,z:a.z-b.z});
export const scale=(a,s)=>({x:a.x*s,y:a.y*s,z:a.z*s});
export const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
export const length=a=>Math.hypot(a.x,a.y,a.z);
export function normalize(a){const l=length(a);return l===0?{x:0,y:0,z:0}:scale(a,1/l);}
export const distance=(a,b)=>length(sub(a,b));
