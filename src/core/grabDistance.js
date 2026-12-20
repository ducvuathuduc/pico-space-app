// PicoSpace Gallery core utility — pure, unit-tested.
export function canGrab(dist,angleDeg,maxDist=0.25,maxAngle=35){return dist<=maxDist&&Math.abs(angleDeg)<=maxAngle;}
