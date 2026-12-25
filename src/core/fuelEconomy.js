// PicoSpace Gallery core utility — pure, unit-tested.
// Fuel economy conversions and trip cost.
export const lPer100Km=(litres,km)=>litres/km*100;
export const mpgToL100=mpg=>235.214583/mpg;
export const tripFuelCost=(km,l100,pricePerLitre)=>km/100*l100*pricePerLitre;
