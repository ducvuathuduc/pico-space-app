// PicoSpace Gallery core utility — pure, unit-tested.
// Appliance energy use and electricity cost.
export const energyKwh=(watts,hours)=>watts*hours/1000;
export const energyCost=(kwh,pricePerKwh)=>kwh*pricePerKwh;
export const dailyCost=(watts,hoursPerDay,pricePerKwh)=>energyCost(energyKwh(watts,hoursPerDay),pricePerKwh);
export const monthlyKwh=(watts,hoursPerDay,days=30)=>energyKwh(watts,hoursPerDay)*days;
