// PicoSpace Gallery core utility — pure, unit-tested.
// NTC thermistor: beta model R = R0 e^(B(1/T - 1/T0)); Steinhart-Hart refines
 // it with 1/T = A + B ln R + C (ln R)^3.
export const thermistorResistanceBetaOhm=(tempK,r0Ohm=10000,betaK=3950,t0K=298.15)=>
  r0Ohm*Math.exp(betaK*(1/tempK-1/t0K));
export const thermistorTempBetaK=(resistanceOhm,r0Ohm=10000,betaK=3950,t0K=298.15)=>
  1/(1/t0K+Math.log(resistanceOhm/r0Ohm)/betaK);
export const steinhartHartTempK=(resistanceOhm,a=1.129241e-3,b=2.341077e-4,c=8.775468e-8)=>{
  const lnR=Math.log(resistanceOhm);
  return 1/(a+b*lnR+c*lnR**3);
};
