// PicoSpace Gallery core utility — pure, unit-tested.
// Lens dioptre power and combined lenses.
export const dioptres=(focalLengthM)=>1/focalLengthM;
export const focalFromDioptres=(d)=>1/d;
export const combinedPower=(powers)=>powers.reduce((a,b)=>a+b,0);
export const magnificationPower=(focalLengthM)=>0.25/focalLengthM+1;
