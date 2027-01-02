// PicoSpace Gallery core utility — pure, unit-tested.
// Kleiber law BMR ~ 70*M^0.75 kcal/day (M in kg); mass-specific rate BMR/M.
export const kleiberBmrKcal=(massKg)=>70*massKg**0.75;
export const massSpecificBmr=(massKg)=>kleiberBmrKcal(massKg)/massKg;
