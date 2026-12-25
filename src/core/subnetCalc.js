// PicoSpace Gallery core utility — pure, unit-tested.
// IPv4 subnet maths.
export const hostCount=prefix=>prefix>=31?0:2**(32-prefix)-2;
export const subnetMask=prefix=>prefix===0?'0.0.0.0':[0,1,2,3].map(i=>{const bits=Math.max(0,Math.min(8,prefix-i*8));return 256-2**(8-bits);}).join('.');
