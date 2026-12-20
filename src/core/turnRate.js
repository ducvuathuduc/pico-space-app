// PicoSpace Gallery core utility — pure, unit-tested.
export function limitTurn(rate,maxDegPerSec,dt){const cap=maxDegPerSec*dt;return Math.max(-cap,Math.min(cap,rate*dt));}
