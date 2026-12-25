// PicoSpace Gallery core utility — pure, unit-tested.
// Sleep-cycle bedtime planning.
export const CYCLE_MIN=90;
export function bedtimes(wakeMin,cycles=[6,5,4]){return cycles.map(c=>((wakeMin-c*CYCLE_MIN)%1440+1440)%1440);}
export const sleepMinutes=cycles=>cycles*CYCLE_MIN;
