// PicoSpace Gallery core utility — pure, unit-tested.
// Continuity A1 v1 = A2 v2 with Bernoulli pressure drop between sections.
export const throatVelocity=(inletVelocity,inletArea,throatArea)=>
  inletVelocity*inletArea/throatArea;
export const pressureDropPa=(density,inletVelocity,inletArea,throatArea)=>{
  const v2=throatVelocity(inletVelocity,inletArea,throatArea);
  return 0.5*density*(v2*v2-inletVelocity*inletVelocity);
};
export const flowRateFromDrop=(density,inletArea,throatArea,dropPa)=>{
  const ratio=inletArea/throatArea;
  const v1=Math.sqrt(2*dropPa/(density*(ratio*ratio-1)));
  return inletArea*v1;
};
