// PicoSpace Gallery core utility — pure, unit-tested.
// Reservoir sampling (Algorithm R) over unbounded telemetry streams.
export function reservoirSample(stream,k,random=Math.random){if(k<0)throw new RangeError('k');
const reservoir=[];let i=0;for(const item of stream){i++;
if(reservoir.length<k)reservoir.push(item);
else if(k>0){const j=Math.floor(random()*i);if(j<k)reservoir[j]=item;}}return reservoir;}
export function mulberry32(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;
let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);
return ((t^(t>>>14))>>>0)/4294967296;};}
