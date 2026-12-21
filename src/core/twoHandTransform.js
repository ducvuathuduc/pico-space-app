// PicoSpace Gallery core utility — pure, unit-tested.

// Two-hand (or two-controller) manipulation of a panel/photo: derive the
// scale factor, rotation delta and midpoint travel between two frames.
const dist = (a,b) => Math.hypot(b.x-a.x, b.y-a.y);
const ang = (a,b) => Math.atan2(b.y-a.y, b.x-a.x);
export function twoHandDelta(prevA, prevB, curA, curB, {minScale=0.25, maxScale=4}={}) {
  const prevDist = dist(prevA, prevB);
  if (prevDist === 0) throw new RangeError('previous hand positions must differ');
  const rawScale = dist(curA, curB) / prevDist;
  let rot = ang(curA, curB) - ang(prevA, prevB);
  rot = Math.atan2(Math.sin(rot), Math.cos(rot));
  return {
    scale: Math.min(maxScale, Math.max(minScale, rawScale)),
    rotation: rot,
    midpointDelta: {
      x: (curA.x+curB.x)/2 - (prevA.x+prevB.x)/2,
      y: (curA.y+curB.y)/2 - (prevA.y+prevB.y)/2,
    },
  };
}
