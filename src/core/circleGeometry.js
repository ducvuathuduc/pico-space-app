// PicoSpace Gallery core utility — pure, unit-tested.
// Circle circumference, area and sector maths.
export const circumference=(r)=>2*Math.PI*r;
export const circleArea=(r)=>Math.PI*r*r;
export const sectorArea=(r,deg)=>circleArea(r)*deg/360;
export const arcLength=(r,deg)=>circumference(r)*deg/360;
export const chordLength=(r,deg)=>2*r*Math.sin(deg*Math.PI/360);
