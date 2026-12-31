// PicoSpace Gallery core utility — pure, unit-tested.
// Mosteller: sqrt(H*W/3600). Du Bois: 0.007184 H^0.725 W^0.425.
// Height in cm, weight in kg, result in m^2.
export const mostellerBsa=(heightCm,weightKg)=>
  Math.sqrt(heightCm*weightKg/3600);
export const duBoisBsa=(heightCm,weightKg)=>
  0.007184*Math.pow(heightCm,0.725)*Math.pow(weightKg,0.425);
