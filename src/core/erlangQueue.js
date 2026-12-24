// PicoSpace Gallery core utility — pure, unit-tested.
// Erlang B (loss) and Erlang C (wait) models for ticket-desk staffing.
export function erlangB(servers,trafficErlangs){let b=1;
for(let n=1;n<=servers;n++)b=(trafficErlangs*b)/(n+trafficErlangs*b);return b;}
export function erlangC(servers,trafficErlangs){if(trafficErlangs>=servers)return 1;
const b=erlangB(servers,trafficErlangs);const rho=trafficErlangs/servers;
return b/(1-rho*(1-b));}
export function utilization(servers,trafficErlangs){return trafficErlangs/servers;}
