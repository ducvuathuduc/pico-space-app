// PicoSpace Gallery core utility — pure, unit-tested.
// Mifflin-St Jeor BMR and TDEE.
export function bmr({sex,kg,cm,age}){return 10*kg+6.25*cm-5*age+(sex==='male'?5:-161);}
export const tdee=(b,factor)=>b*factor;
export const ACTIVITY={sedentary:1.2,light:1.375,moderate:1.55,active:1.725};
