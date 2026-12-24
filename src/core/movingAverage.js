// PicoSpace Gallery core utility — pure, unit-tested.
// Moving averages for smoothing FPS / dwell telemetry series.
export function movingAverage(values,window){if(window<1)throw new RangeError('window');
const out=[];let sum=0;for(let i=0;i<values.length;i++){sum+=values[i];
if(i>=window)sum-=values[i-window];if(i>=window-1)out.push(sum/window);}return out;}
export function weightedMovingAverage(values,weights){const wsum=weights.reduce((a,b)=>a+b,0);
const out=[];for(let i=weights.length-1;i<values.length;i++){let s=0;
for(let j=0;j<weights.length;j++)s+=values[i-weights.length+1+j]*weights[j];out.push(s/wsum);}return out;}
export function cumulativeAverage(values){const out=[];let sum=0;
values.forEach((v,i)=>{sum+=v;out.push(sum/(i+1));});return out;}
