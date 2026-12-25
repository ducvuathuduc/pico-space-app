// PicoSpace Gallery core utility — pure, unit-tested.
// Aquarium volume and heater sizing.
export const volumeLitres=(l,w,h)=>l*w*h/1000;
export const heaterWatts=litres=>Math.ceil(litres*1);
export const waterChangeLitres=(litres,pct)=>litres*pct/100;
