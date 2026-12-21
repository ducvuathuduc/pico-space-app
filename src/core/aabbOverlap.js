// PicoSpace Gallery core utility — pure, unit-tested.
// Axis-aligned bounding boxes for pedestals/exhibits: overlap tests stop
// two exhibits being placed intersecting each other in the room layout.
export function aabbOverlap(a, b) {
  return a.min[0] < b.max[0] && a.max[0] > b.min[0]
      && a.min[1] < b.max[1] && a.max[1] > b.min[1]
      && a.min[2] < b.max[2] && a.max[2] > b.min[2];
}
export function aabbIntersectionVolume(a, b) {
  let v = 1;
  for (let i=0;i<3;i++) {
    const len = Math.min(a.max[i],b.max[i]) - Math.max(a.min[i],b.min[i]);
    if (len <= 0) return 0;
    v *= len;
  }
  return v;
}
export function aabbFromCenterSize(center, size) {
  return { min: center.map((c,i)=>c-size[i]/2), max: center.map((c,i)=>c+size[i]/2) };
}
