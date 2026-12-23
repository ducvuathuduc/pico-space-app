// PicoSpace Gallery core utility — pure, unit-tested.
// GLSL-style refract() for glass display cases; null on TIR.
export function refractVector(incident,normal,eta){const dot=incident.x*normal.x+incident.y*normal.y+incident.z*normal.z;
const k=1-eta*eta*(1-dot*dot);if(k<0)return null;const f=eta*dot+Math.sqrt(k);
return{x:eta*incident.x-f*normal.x,y:eta*incident.y-f*normal.y,z:eta*incident.z-f*normal.z};}
export function criticalAngle(n1,n2){return n1<=n2?null:Math.asin(n2/n1);}
