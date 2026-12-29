// PicoSpace Gallery core utility — pure, unit-tested.
// Intersection-over-union for axis-aligned boxes {x1,y1,x2,y2}.
export const boxArea = (b) => Math.max(0, b.x2 - b.x1) * Math.max(0, b.y2 - b.y1);
export const boxIntersectionArea = (a, b) => {
  const w = Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1);
  const h = Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1);
  return Math.max(0, w) * Math.max(0, h);
};
export const boxIou = (a, b) => {
  const inter = boxIntersectionArea(a, b);
  const union = boxArea(a) + boxArea(b) - inter;
  return union === 0 ? 0 : inter / union;
};
