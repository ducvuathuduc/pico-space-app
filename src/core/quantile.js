// PicoSpace Gallery core utility — pure, unit-tested.
// Type-7 quantiles for frame-latency percentiles (p50/p95/p99).
export function quantile(values,q){if(!values.length)throw new RangeError('empty');
const sorted=[...values].sort((a,b)=>a-b);const pos=(sorted.length-1)*q;
const base=Math.floor(pos),rest=pos-base;
return sorted[base]+(sorted[base+1]!==undefined?rest*(sorted[base+1]-sorted[base]):0);}
export function median(values){return quantile(values,0.5);}
export function iqr(values){return quantile(values,0.75)-quantile(values,0.25);}
export function percentileRank(values,value){const below=values.filter(v=>v<value).length;
const equal=values.filter(v=>v===value).length;return (below+equal/2)/values.length*100;}
