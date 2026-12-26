// PicoSpace Gallery core utility — pure, unit-tested.
// Battery watt-hours, runtime and C-rate.
export const wattHours=(volts,ampHours)=>volts*ampHours;
export const runtimeHours=(wh,loadW)=>wh/loadW;
export const cRate=(currentA,ampHours)=>currentA/ampHours;
export const chargeTimeHours=(ampHours,chargeA,efficiency=0.9)=>ampHours/(chargeA*efficiency);
