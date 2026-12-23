// PicoSpace Gallery core utility — pure, unit-tested.
// Net present value and simple payback for exhibit spend.
export function npv(rate,cashflows){return cashflows.reduce((s,cf,t)=>s+cf/(1+rate)**t,0);}
export function paybackPeriod(cashflows){let cum=0;for(let t=0;t<cashflows.length;t++){const prev=cum;cum+=cashflows[t];
if(cum>=0&&t>0)return (t-1)+(-prev)/cashflows[t];if(cum>=0)return 0;}return Infinity;}
