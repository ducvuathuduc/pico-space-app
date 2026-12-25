// PicoSpace Gallery core utility — pure, unit-tested.
// Paint coverage and coats.
export const litresNeeded=(areaM2,coveragePerLitre,coats=2)=>areaM2*coats/coveragePerLitre;
export const cansNeeded=(litres,canSize)=>Math.ceil(litres/canSize);
