// PicoSpace Gallery core utility — pure, unit-tested.
// Cubic Hermite interpolation with explicit endpoint tangents.
export function hermiteValue(p0,m0,p1,m1,t){const t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*p0+(t3-2*t2+t)*m0+(-2*t3+3*t2)*p1+(t3-t2)*m1;}
export function hermiteDerivative(p0,m0,p1,m1,t){return (6*t*t-6*t)*p0+(3*t*t-4*t+1)*m0+(-6*t*t+6*t)*p1+(3*t*t-2*t)*m1;}
