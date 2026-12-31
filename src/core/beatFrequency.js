// PicoSpace Gallery core utility — pure, unit-tested.
// Two close tones beat at |f1-f2| around the carrier (f1+f2)/2.
export const beatFrequencyHz=(f1,f2)=>Math.abs(f1-f2);
export const carrierFrequencyHz=(f1,f2)=>(f1+f2)/2;
export const beatPeriodS=(f1,f2)=>1/beatFrequencyHz(f1,f2);
