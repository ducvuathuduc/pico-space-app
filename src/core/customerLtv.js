// PicoSpace Gallery core utility — pure, unit-tested.
// Customer lifetime value.
export const ltv=(arpuMonthly,marginPct,churnPct)=>arpuMonthly*(marginPct/100)/(churnPct/100);
export const ltvToCac=(value,cac)=>value/cac;
export const paybackMonths=(cac,arpuMonthly,marginPct)=>cac/(arpuMonthly*marginPct/100);
