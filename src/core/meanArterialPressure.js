// PicoSpace Gallery core utility — pure, unit-tested.
// MAP = DBP + (SBP-DBP)/3; pulse pressure = SBP-DBP.
export const meanArterialPressure=(systolic,diastolic)=>
  diastolic+(systolic-diastolic)/3;
export const pulsePressure=(systolic,diastolic)=>systolic-diastolic;
export const isHypotensiveMap=(systolic,diastolic)=>
  meanArterialPressure(systolic,diastolic)<65;
