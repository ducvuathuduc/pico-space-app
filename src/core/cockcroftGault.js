// PicoSpace Gallery core utility — pure, unit-tested.
// CrCl (mL/min) = ((140-age) * weight kg) / (72 * Scr mg/dL), x0.85 female.
export const creatinineClearance=(ageYears,weightKg,serumCreatinineMgDl,female=false)=>{
  const base=((140-ageYears)*weightKg)/(72*serumCreatinineMgDl);
  return female?base*0.85:base;
};
