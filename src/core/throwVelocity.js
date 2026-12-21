// PicoSpace Gallery core utility — pure, unit-tested.
// Estimates release velocity when a visitor throws/tosses a virtual
// object, from recent controller pose samples ({t ms, pos [x,y,z]}).
export function estimateThrowVelocity(samples) {
  if (!Array.isArray(samples) || samples.length < 2) return { velocity:[0,0,0], speed:0 };
  const first=samples[0], last=samples[samples.length-1];
  const dt=(last.t-first.t)/1000;
  if (dt<=0) return { velocity:[0,0,0], speed:0 };
  const velocity=last.pos.map((v,i)=>(v-first.pos[i])/dt);
  return { velocity, speed: Math.hypot(...velocity) };
}
export function peakSpeed(samples) {
  let peak=0;
  for (let i=1;i<samples.length;i++) {
    const dt=(samples[i].t-samples[i-1].t)/1000;
    if (dt<=0) continue;
    const d=Math.hypot(...samples[i].pos.map((v,j)=>v-samples[i-1].pos[j]));
    peak=Math.max(peak,d/dt);
  }
  return peak;
}
