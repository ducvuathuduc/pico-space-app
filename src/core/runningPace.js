// PicoSpace Gallery core utility — pure, unit-tested.
// Running pace and finish-time projection.
export const paceSecPerKm=(sec,km)=>sec/km;
export const projectedFinish=(sec,fromKm,toKm)=>sec/fromKm*toKm;
export function formatPace(secPerKm){const m=Math.floor(secPerKm/60),s=Math.round(secPerKm%60);return `${m}:${String(s).padStart(2,'0')}/km`;}
