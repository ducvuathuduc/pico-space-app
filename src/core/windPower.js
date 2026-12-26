// PicoSpace Gallery core utility — pure, unit-tested.
// Wind turbine power and the Betz limit.
export const BETZ_LIMIT=16/27;
export const windPower=(airDensity,rotorRadiusM,windSpeed,cp=0.4)=>0.5*airDensity*Math.PI*rotorRadiusM**2*windSpeed**3*cp;
export const maxWindPower=(airDensity,rotorRadiusM,windSpeed)=>windPower(airDensity,rotorRadiusM,windSpeed,BETZ_LIMIT);
export const sweptArea=(rotorRadiusM)=>Math.PI*rotorRadiusM**2;
