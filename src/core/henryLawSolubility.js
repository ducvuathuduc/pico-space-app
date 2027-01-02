// PicoSpace Gallery core utility — pure, unit-tested.
// Henry law: dissolved concentration c = kH * partial pressure; mole fraction form x=P/KH.
export const henryConcentration=(kh,partialPressure)=>kh*partialPressure;
export const henryMoleFraction=(pressure,kh)=>pressure/kh;
