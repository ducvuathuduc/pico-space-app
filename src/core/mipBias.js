// PicoSpace Gallery core utility — pure, unit-tested.
export function mipBias(dist,base=2){return Math.max(0,Math.log2(Math.max(1,dist/base)));}
