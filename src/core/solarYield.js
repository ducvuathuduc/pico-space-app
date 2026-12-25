// PicoSpace Gallery core utility — pure, unit-tested.
// Solar panel daily yield estimate.
export const dailyYieldKwh=(kwp,sunHours,derate=0.8)=>kwp*sunHours*derate;
export const panelsNeeded=(targetKwh,panelW,sunHours,derate=0.8)=>Math.ceil(targetKwh/(panelW/1000*sunHours*derate));
