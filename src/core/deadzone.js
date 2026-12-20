// PicoSpace Gallery core utility — pure, unit-tested.
export function deadzone(v,dz=0.15){const a=Math.abs(v);if(a<=dz)return 0;return Math.sign(v)*Math.min(1,(a-dz)/(1-dz));}
