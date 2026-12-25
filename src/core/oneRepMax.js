// PicoSpace Gallery core utility — pure, unit-tested.
// One-rep-max estimates (Epley and Brzycki).
export const epley=(w,reps)=>reps===1?w:w*(1+reps/30);
export const brzycki=(w,reps)=>w*36/(37-reps);
export const percentOfMax=(w,max)=>w/max*100;
