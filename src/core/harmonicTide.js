// PicoSpace Gallery core utility — pure, unit-tested.
// Sum of harmonic constituents: height = mean + sum A*cos(w*t - phase).
export const tideHeight = (meanLevel, constituents, hours) =>
  meanLevel + constituents.reduce((s,c)=>s+c.amplitude*Math.cos((c.speedDegPerHour*hours-c.phaseDeg)*Math.PI/180),0);
// Range over one M2 cycle sampled finely (max-min), for a quick sanity metric.
export const tideRangeApprox = (meanLevel, constituents, periodHours=12.42, steps=720) => {
  let lo=Infinity,hi=-Infinity;
  for(let i=0;i<=steps;i++){const h=tideHeight(meanLevel,constituents,periodHours*i/steps);lo=Math.min(lo,h);hi=Math.max(hi,h);}
  return hi-lo;
};
