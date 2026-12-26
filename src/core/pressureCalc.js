// PicoSpace Gallery core utility — pure, unit-tested.
// Pressure and hydrostatic pressure.
export const pressure=(forceN,areaM2)=>forceN/areaM2;
export const hydrostaticPressure=(rho,depthM,g=9.80665)=>rho*g*depthM;
export const atmToPa=(atm)=>atm*101325;
export const paToAtm=(pa)=>pa/101325;
export const forceFromPressure=(pa,areaM2)=>pa*areaM2;
