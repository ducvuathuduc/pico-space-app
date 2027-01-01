// PicoSpace Gallery core utility — pure, unit-tested.
// Modified Goodman line: Sa/Se + Sm/Sut = 1 at the fatigue limit.
export const meanStress=(maxStress,minStress)=>(maxStress+minStress)/2;
export const alternatingStress=(maxStress,minStress)=>(maxStress-minStress)/2;
export const goodmanAllowableAlternating=(enduranceLimit,meanStressValue,ultimateStrength)=>
  enduranceLimit*(1-meanStressValue/ultimateStrength);
export const goodmanSafetyFactor=(alternating,enduranceLimit,mean,ultimateStrength)=>
  1/(alternating/enduranceLimit+mean/ultimateStrength);
