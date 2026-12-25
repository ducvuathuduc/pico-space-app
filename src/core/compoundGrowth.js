// PicoSpace Gallery core utility — pure, unit-tested.
// Compound growth and rule of 72.
export const compound=(p,ratePct,years,n=12)=>p*Math.pow(1+ratePct/100/n,n*years);
export const ruleOf72=ratePct=>72/ratePct;
export const doublingYears=ratePct=>Math.log(2)/Math.log(1+ratePct/100);
