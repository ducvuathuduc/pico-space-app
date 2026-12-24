// PicoSpace Gallery core utility — pure, unit-tested.
// Moon phase from synodic month, for the night-sky exhibit overlay.
const SYNODIC=29.530588853;const KNOWN_NEW_MOON=Date.UTC(2000,0,6,18,14);
export function moonAgeDays(date){const days=(date.getTime()-KNOWN_NEW_MOON)/86400000;
return ((days%SYNODIC)+SYNODIC)%SYNODIC;}
export function moonIllumination(date){return (1-Math.cos(2*Math.PI*moonAgeDays(date)/SYNODIC))/2;}
export function moonPhaseName(date){const age=moonAgeDays(date);
const names=['New Moon','Waxing Crescent','First Quarter','Waxing Gibbous','Full Moon','Waning Gibbous','Last Quarter','Waning Crescent'];
return names[Math.floor(((age/SYNODIC)*8+0.5)%8)];}
