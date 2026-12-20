// PicoSpace Gallery core utility — pure, unit-tested.
export function patternMs(pattern){return pattern.reduce((a,p)=>a+p.duration+(p.pause||0),0);}
