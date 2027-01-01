// PicoSpace Gallery core utility — pure, unit-tested.
// Darcy friction factor for turbulent pipe flow. Colebrook is implicit and is
 // solved by fixed-point iteration seeded with the Haaland approximation.
export const haalandFrictionFactor=(reynolds,relativeRoughness)=>{
  const inv=-1.8*Math.log10((relativeRoughness/3.7)**1.11+6.9/reynolds);
  return 1/(inv*inv);
};
export const colebrookFrictionFactor=(reynolds,relativeRoughness)=>{
  let f=haalandFrictionFactor(reynolds,relativeRoughness);
  for(let i=0;i<50;i++){
    const inv=-2*Math.log10(relativeRoughness/3.7+2.51/(reynolds*Math.sqrt(f)));
    f=1/(inv*inv);
  }
  return f;
};
export const fullyRoughFrictionFactor=(relativeRoughness)=>{
  const inv=-2*Math.log10(relativeRoughness/3.7);
  return 1/(inv*inv);
};
