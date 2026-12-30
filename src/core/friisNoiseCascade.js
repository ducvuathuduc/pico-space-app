// PicoSpace Gallery core utility — pure, unit-tested.
// Friis formula: F = F1 + (F2-1)/G1 + (F3-1)/(G1 G2) + ... (linear units).
export const friisNoiseFactor = (stages) => {
  // stages: [{noiseFactor, gain}] linear
  let f=0, gainProd=1;
  stages.forEach((s,i)=>{
    f += i===0 ? s.noiseFactor : (s.noiseFactor-1)/gainProd;
    gainProd*=s.gain;
  });
  return f;
};
export const noiseFigureDb = (factor) => 10*Math.log10(factor);
export const dbToLinear = (db) => Math.pow(10,db/10);
