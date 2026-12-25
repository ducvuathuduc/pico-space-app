// PicoSpace Gallery core utility — pure, unit-tested.
// Torque, RPM and power.
export const powerFromTorque=(torqueNm,rpm)=>torqueNm*rpm*2*Math.PI/60;
export const torqueFromPower=(watts,rpm)=>watts*60/(rpm*2*Math.PI);
export const wattsToHp=w=>w/745.7;
