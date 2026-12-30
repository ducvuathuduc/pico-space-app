// PicoSpace Gallery core utility — pure, unit-tested.
// Macaulay and modified duration of a fixed-coupon bond (annual periods).
export const bondPrice = (face, couponRate, yieldRate, periods) => {
  const c=face*couponRate;
  let p=0;
  for(let t=1;t<=periods;t++) p+=c/Math.pow(1+yieldRate,t);
  return p+face/Math.pow(1+yieldRate,periods);
};
export const macaulayDuration = (face, couponRate, yieldRate, periods) => {
  const c=face*couponRate;
  let pv=0, weighted=0;
  for(let t=1;t<=periods;t++){
    const cf=t===periods?c+face:c;
    const d=cf/Math.pow(1+yieldRate,t);
    pv+=d; weighted+=t*d;
  }
  return weighted/pv;
};
export const modifiedDuration = (face, couponRate, yieldRate, periods) =>
  macaulayDuration(face,couponRate,yieldRate,periods)/(1+yieldRate);
