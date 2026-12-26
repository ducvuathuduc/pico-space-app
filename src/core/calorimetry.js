// PicoSpace Gallery core utility — pure, unit-tested.
// Mixing temperatures by heat capacity.
export const mixingTemperature=(m1,c1,t1,m2,c2,t2)=>(m1*c1*t1+m2*c2*t2)/(m1*c1+m2*c2);
export const heatCapacity=(massKg,specificHeat)=>massKg*specificHeat;
export const tempRise=(joules,massKg,specificHeat)=>joules/(massKg*specificHeat);
