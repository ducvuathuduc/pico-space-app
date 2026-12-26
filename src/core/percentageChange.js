// PicoSpace Gallery core utility — pure, unit-tested.
// Percentage change and reverse percentage.
export const percentChange=(from,to)=>(to-from)/from*100;
export const percentOf=(part,whole)=>part/whole*100;
export const applyPercent=(value,pct)=>value*(1+pct/100);
export const reversePercent=(result,pct)=>result/(1+pct/100);
