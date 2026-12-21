// PicoSpace Gallery core utility — pure, unit-tested.

// One Euro filter (Casiez et al.): low jitter at rest, low lag in fast
// motion — the standard choice for smoothing controller/hand poses.
const alpha = (cutoff, dt) => 1 / (1 + (1/(2*Math.PI*cutoff)) / dt);
export function createOneEuroFilter({minCutoff=1.0, beta=0.007, dCutoff=1.0}={}) {
  let xPrev = null, dxPrev = 0, tPrev = null;
  return {
    filter(x, tSeconds) {
      if (xPrev === null) { xPrev = x; tPrev = tSeconds; return x; }
      const dt = tSeconds - tPrev;
      if (!(dt > 0)) return xPrev;
      tPrev = tSeconds;
      const dx = (x - xPrev) / dt;
      const dxHat = dxPrev + alpha(dCutoff, dt) * (dx - dxPrev);
      dxPrev = dxHat;
      const cutoff = minCutoff + beta * Math.abs(dxHat);
      xPrev = xPrev + alpha(cutoff, dt) * (x - xPrev);
      return xPrev;
    },
    reset() { xPrev = null; dxPrev = 0; tPrev = null; },
  };
}
