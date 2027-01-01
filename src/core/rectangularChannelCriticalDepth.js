// PicoSpace Gallery core utility — pure, unit-tested.
// Critical depth yc = (q^2/g)^(1/3) for unit discharge q; specific energy
 // E = y + v^2/(2g) is minimised at critical flow, Emin = 3 yc / 2.
export const criticalDepthM=(unitDischargeM2S)=>(unitDischargeM2S**2/9.81)**(1/3);
export const criticalVelocityMS=(unitDischargeM2S)=>Math.sqrt(9.81*criticalDepthM(unitDischargeM2S));
export const specificEnergyM=(depthM,velocityMS)=>depthM+velocityMS**2/(2*9.81);
export const minSpecificEnergyM=(unitDischargeM2S)=>1.5*criticalDepthM(unitDischargeM2S);
