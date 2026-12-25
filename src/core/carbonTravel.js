// PicoSpace Gallery core utility — pure, unit-tested.
// Travel CO2 estimates.
export const CO2_G_PER_KM={car:192,bus:105,train:41,flight:255,bike:0};
export const tripCo2Kg=(mode,km)=>CO2_G_PER_KM[mode]*km/1000;
export const treesToOffset=kg=>kg/21;
