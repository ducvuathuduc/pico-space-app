// PicoSpace Gallery core utility — pure, unit-tested.
// Sphere, cylinder and cone volumes.
export const sphereVolume=(r)=>4/3*Math.PI*r**3;
export const sphereSurface=(r)=>4*Math.PI*r*r;
export const cylinderVolume=(r,h)=>Math.PI*r*r*h;
export const coneVolume=(r,h)=>Math.PI*r*r*h/3;
export const boxVolume=(l,w,h)=>l*w*h;
