// PicoSpace Gallery core utility — pure, unit-tested.
// EV range and charging time.
export const rangeKm=(batteryKwh,whPerKm)=>batteryKwh*1000/whPerKm;
export const chargeHours=(kwhNeeded,chargerKw,efficiency=0.9)=>kwhNeeded/(chargerKw*efficiency);
export const costPer100Km=(whPerKm,pricePerKwh)=>whPerKm/10*pricePerKwh;
