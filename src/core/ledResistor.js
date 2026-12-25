// PicoSpace Gallery core utility — pure, unit-tested.
// LED series resistor sizing.
export const ledResistor=(supplyV,ledV,amps)=>(supplyV-ledV)/amps;
export const resistorPower=(supplyV,ledV,amps)=>(supplyV-ledV)*amps;
export const nearestE12=r=>{const base=[10,12,15,18,22,27,33,39,47,56,68,82];const exp=Math.floor(Math.log10(r));const scaled=r/10**exp*10;const pick=base.find(b=>b>=scaled)??100;return pick/10*10**exp;};
