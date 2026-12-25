// PicoSpace Gallery core utility — pure, unit-tested.
// Hotel occupancy, ADR and RevPAR.
export const occupancy=(sold,available)=>sold/available*100;
export const adr=(revenue,sold)=>revenue/sold;
export const revpar=(revenue,available)=>revenue/available;
