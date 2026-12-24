// PicoSpace Gallery core utility — pure, unit-tested.
// Perspective projection matrix (column-major, WebGL convention).
export function perspectiveMatrix(fovYRad,aspect,near,far){if(near<=0||far<=near)throw new RangeError('near/far');
const f=1/Math.tan(fovYRad/2);const m=new Array(16).fill(0);
m[0]=f/aspect;m[5]=f;m[10]=(far+near)/(near-far);m[11]=-1;m[14]=2*far*near/(near-far);return m;}
export function horizontalFov(fovYRad,aspect){return 2*Math.atan(Math.tan(fovYRad/2)*aspect);}
export function frustumHeightAt(fovYRad,distance){return 2*distance*Math.tan(fovYRad/2);}
