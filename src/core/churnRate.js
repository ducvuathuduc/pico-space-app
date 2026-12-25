// PicoSpace Gallery core utility — pure, unit-tested.
// Customer churn and retention.
export const churnRate=(lost,start)=>start?lost/start*100:0;
export const retentionRate=(lost,start)=>100-churnRate(lost,start);
export const projectedCustomers=(start,churnPct,months)=>start*Math.pow(1-churnPct/100,months);
