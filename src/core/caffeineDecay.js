// PicoSpace Gallery core utility — pure, unit-tested.
// Caffeine half-life decay.
export const caffeineRemaining=(mg,hours,halfLife=5)=>mg*Math.pow(0.5,hours/halfLife);
export const hoursToBelow=(mg,target,halfLife=5)=>halfLife*Math.log2(mg/target);
