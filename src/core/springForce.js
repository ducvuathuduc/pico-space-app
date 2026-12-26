// PicoSpace Gallery core utility — pure, unit-tested.
// Hooke's law, elastic energy and spring period.
export const springForce=(kNPerM,stretchM)=>kNPerM*stretchM;
export const elasticEnergy=(kNPerM,stretchM)=>0.5*kNPerM*stretchM*stretchM;
export const springPeriod=(massKg,kNPerM)=>2*Math.PI*Math.sqrt(massKg/kNPerM);
export const springFrequency=(massKg,kNPerM)=>1/springPeriod(massKg,kNPerM);
