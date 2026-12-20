// PicoSpace Gallery core utility — pure, unit-tested.
export function decimatedTris(tris,ratio){return Math.max(12,Math.round(tris*Math.min(1,Math.max(0.01,ratio))));}
