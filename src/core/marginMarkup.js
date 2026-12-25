// PicoSpace Gallery core utility — pure, unit-tested.
// Margin versus markup conversion.
export const markupPrice=(cost,markupPct)=>cost*(1+markupPct/100);
export const marginPrice=(cost,marginPct)=>cost/(1-marginPct/100);
export const marginOf=(price,cost)=>(price-cost)/price*100;
