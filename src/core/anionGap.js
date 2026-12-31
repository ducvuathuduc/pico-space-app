// PicoSpace Gallery core utility — pure, unit-tested.
// Anion gap = Na - (Cl + HCO3), all in mEq/L; albumin correction
// adds 2.5 per g/dL albumin below 4.0.
export const anionGap=(sodium,chloride,bicarbonate)=>
  sodium-(chloride+bicarbonate);
export const albuminCorrectedGap=(sodium,chloride,bicarbonate,albuminGDl)=>
  anionGap(sodium,chloride,bicarbonate)+2.5*(4.0-albuminGDl);
