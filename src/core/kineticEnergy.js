// PicoSpace Gallery core utility — pure, unit-tested.
// Kinetic/potential energy, work and power.
export const kineticEnergy=(massKg,speed)=>0.5*massKg*speed*speed;
export const potentialEnergy=(massKg,heightM,g=9.80665)=>massKg*g*heightM;
export const workDone=(forceN,distanceM)=>forceN*distanceM;
export const powerWatts=(joules,seconds)=>joules/seconds;
export const speedFromKinetic=(joules,massKg)=>Math.sqrt(2*joules/massKg);
