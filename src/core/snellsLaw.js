// PicoSpace Gallery core utility — pure, unit-tested.
// Snell's law: n1*sin(theta1) = n2*sin(theta2); critical angle for TIR.
const rad=(d)=>d*Math.PI/180, deg=(r)=>r*180/Math.PI;
export const refractedAngleDeg=(n1,n2,theta1Deg)=>{
  const s=n1*Math.sin(rad(theta1Deg))/n2;
  if(Math.abs(s)>1) throw new RangeError('total internal reflection: no refracted ray');
  return deg(Math.asin(s));
};
export const criticalAngleDeg=(nDense,nRare)=>{
  if(nDense<=nRare) throw new RangeError('critical angle needs nDense > nRare');
  return deg(Math.asin(nRare/nDense));
};
export const isTotalInternalReflection=(n1,n2,theta1Deg)=>
  n1>n2 && theta1Deg>criticalAngleDeg(n1,n2);
