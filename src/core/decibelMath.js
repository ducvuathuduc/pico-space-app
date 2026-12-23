// PicoSpace Gallery core utility — pure, unit-tested.
// Logarithmic addition of incoherent sound levels.
export function addDecibels(levels){if(!levels.length)return -Infinity;return 10*Math.log10(levels.reduce((s,l)=>s+10**(l/10),0));}
export function decibelDifferenceRatio(db){return 10**(db/10);}
export function amplitudeToDb(a,ref=1){return 20*Math.log10(Math.abs(a)/ref);}
export function dbToAmplitude(db,ref=1){return ref*10**(db/20);}
