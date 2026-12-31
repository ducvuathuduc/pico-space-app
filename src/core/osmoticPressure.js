// PicoSpace Gallery core utility — pure, unit-tested.
// van 't Hoff: pi = i M R T (M in mol/L, R in L*atm/(mol*K)).
export const R_L_ATM=0.082057;
export const osmoticPressureAtm=(molarity,temperatureK,vanTHoff=1)=>
  vanTHoff*molarity*R_L_ATM*temperatureK;
export const osmoticPressureKpa=(molarity,temperatureK,vanTHoff=1)=>
  osmoticPressureAtm(molarity,temperatureK,vanTHoff)*101.325;
