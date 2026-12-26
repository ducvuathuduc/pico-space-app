// PicoSpace Gallery core utility — pure, unit-tested.
// Capacitor charge, energy and combinations.
export const capacitorCharge=(farads,volts)=>farads*volts;
export const capacitorEnergy=(farads,volts)=>0.5*farads*volts*volts;
export const parallelCapacitance=(caps)=>caps.reduce((a,b)=>a+b,0);
export const seriesCapacitance=(caps)=>1/caps.reduce((a,c)=>a+1/c,0);
