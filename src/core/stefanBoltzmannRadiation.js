// PicoSpace Gallery core utility — pure, unit-tested.
// Black-body radiant exitance M = sigma T^4; net exchange between surfaces.
export const SIGMA=5.670374419e-8;
export const radiantExitanceWm2=(tempK,emissivity=1)=>emissivity*SIGMA*tempK**4;
export const netRadiativeHeatW=(hotK,coldK,areaM2=1,emissivity=1)=>
  emissivity*SIGMA*areaM2*(hotK**4-coldK**4);
export const equilibriumTemperatureK=(absorbedFluxWm2,emissivity=1)=>
  (absorbedFluxWm2/(emissivity*SIGMA))**0.25;
