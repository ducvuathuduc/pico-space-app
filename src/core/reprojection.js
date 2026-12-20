// PicoSpace Gallery core utility — pure, unit-tested.
export function needsReprojection(frameMs,targetMs=11.1){return frameMs>targetMs*1.15;}
