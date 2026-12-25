// PicoSpace Gallery core utility — pure, unit-tested.
// Resistive voltage divider.
export const dividerOutput=(vin,r1,r2)=>vin*r2/(r1+r2);
export const dividerCurrent=(vin,r1,r2)=>vin/(r1+r2);
