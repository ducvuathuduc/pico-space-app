// PicoSpace Gallery core utility — pure, unit-tested.
export function jitterMs(frames){if(frames.length<2)return 0;const m=frames.reduce((a,b)=>a+b,0)/frames.length;return Math.sqrt(frames.reduce((a,b)=>a+(b-m)**2,0)/frames.length);}
