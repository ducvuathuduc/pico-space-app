// PicoSpace Gallery core utility — pure, unit-tested.
// Hydroelectric power from head and flow.
export const hydroPower=(flowM3s,headM,efficiency=0.85,rho=1000,g=9.80665)=>rho*g*flowM3s*headM*efficiency;
export const flowForPower=(watts,headM,efficiency=0.85,rho=1000,g=9.80665)=>watts/(rho*g*headM*efficiency);
