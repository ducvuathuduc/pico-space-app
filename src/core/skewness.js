// PicoSpace Gallery core utility — pure, unit-tested.
// Distribution shape moments for exhibit rating histograms.
const moments=values=>{const m=values.reduce((a,b)=>a+b,0)/values.length;
const m2=values.reduce((a,v)=>a+(v-m)**2,0)/values.length;
const m3=values.reduce((a,v)=>a+(v-m)**3,0)/values.length;
const m4=values.reduce((a,v)=>a+(v-m)**4,0)/values.length;return {m,m2,m3,m4};};
export function skewness(values){const {m2,m3}=moments(values);return m2===0?0:m3/m2**1.5;}
export function excessKurtosis(values){const {m2,m4}=moments(values);return m2===0?0:m4/(m2*m2)-3;}
export function distributionShape(values){const s=skewness(values);
return s>0.5?'right-skewed':s<-0.5?'left-skewed':'roughly symmetric';}
