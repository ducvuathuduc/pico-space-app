// PicoSpace Gallery core utility — pure, unit-tested.
// Z-scores for flagging outlier dwell times in analytics.
export function mean(values){return values.reduce((a,b)=>a+b,0)/values.length;}
export function stdDev(values){const m=mean(values);return Math.sqrt(mean(values.map(v=>(v-m)**2)));}
export function zScores(values){const m=mean(values),sd=stdDev(values);
return sd===0?values.map(()=>0):values.map(v=>(v-m)/sd);}
export function outliers(values,threshold=2){const zs=zScores(values);
return values.filter((_,i)=>Math.abs(zs[i])>threshold);}
