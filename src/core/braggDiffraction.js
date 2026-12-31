// PicoSpace Gallery core utility — pure, unit-tested.
// Bragg's law: m*lambda = 2*d*sin(theta), theta measured from crystal planes.
const rad=(d)=>d*Math.PI/180, deg=(r)=>r*180/Math.PI;
export const braggAngleDeg=(order,wavelength,planeSpacing)=>{
  const s=order*wavelength/(2*planeSpacing);
  if(s>1) throw new RangeError('no Bragg reflection at this order');
  return deg(Math.asin(s));
};
export const planeSpacing=(order,wavelength,thetaDeg)=>
  order*wavelength/(2*Math.sin(rad(thetaDeg)));
export const maxOrder=(wavelength,planeSpacing)=>Math.floor(2*planeSpacing/wavelength);
