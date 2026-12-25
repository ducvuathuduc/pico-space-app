// PicoSpace Gallery core utility — pure, unit-tested.
// Tip and bill splitting.
export function splitBill(total,tipPct,people){const grand=Math.round(total*(1+tipPct/100)*100)/100;return{grand,perPerson:grand/people};}
export const tipAmount=(total,pct)=>total*pct/100;
