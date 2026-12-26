// PicoSpace Gallery core utility — pure, unit-tested.
// Lever torque balance and mechanical advantage.
export const leverEffort=(loadN,loadArmM,effortArmM)=>loadN*loadArmM/effortArmM;
export const leverTorque=(forceN,armM)=>forceN*armM;
export const leverClass=(fulcrum,load,effort)=>{const order=[['fulcrum',fulcrum],['load',load],['effort',effort]].sort((a,b)=>a[1]-b[1]).map(x=>x[0]);return order[1]==='fulcrum'?1:order[1]==='load'?2:3;};
