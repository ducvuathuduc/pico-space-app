// PicoSpace Gallery core utility — pure, unit-tested.
// Buffer pH = pKa + log10([base]/[acid]).
export const bufferPh=(pKa,baseConcentration,acidConcentration)=>
  pKa+Math.log10(baseConcentration/acidConcentration);
export const baseAcidRatioForPh=(pKa,targetPh)=>Math.pow(10,targetPh-pKa);
export const acidFraction=(pKa,ph)=>1/(1+Math.pow(10,ph-pKa));
