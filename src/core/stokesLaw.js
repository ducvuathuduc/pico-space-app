// PicoSpace Gallery core utility — pure, unit-tested.
// Stokes drag and terminal velocity of a sphere.
export const stokesDrag=(viscosity,radiusM,speed)=>6*Math.PI*viscosity*radiusM*speed;
export const terminalVelocity=(radiusM,particleDensity,fluidDensity,viscosity,g=9.80665)=>2*radiusM*radiusM*g*(particleDensity-fluidDensity)/(9*viscosity);
