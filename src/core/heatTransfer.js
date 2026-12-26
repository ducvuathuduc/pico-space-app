// PicoSpace Gallery core utility — pure, unit-tested.
// Sensible heat and conduction through a slab.
export const sensibleHeat=(massKg,specificHeat,deltaT)=>massKg*specificHeat*deltaT;
export const conductionRate=(kWPerMK,areaM2,deltaT,thicknessM)=>kWPerMK*areaM2*deltaT/thicknessM;
export const heatingTime=(joules,powerW)=>joules/powerW;
