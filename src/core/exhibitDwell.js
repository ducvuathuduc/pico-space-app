// PicoSpace Gallery core utility — pure, unit-tested.
export function engagement(dwellSec,interactions){return Math.min(100,Math.round(dwellSec*0.8+interactions*6));}
