// PicoSpace Gallery core utility — pure, unit-tested.
// Progressive tax brackets.
export function taxDue(income,brackets){let tax=0,prev=0;for(const b of brackets){const top=b.upTo??Infinity;if(income>prev)tax+=(Math.min(income,top)-prev)*b.rate;prev=top;}return tax;}
export const effectiveRate=(income,brackets)=>income?taxDue(income,brackets)/income:0;
