// PicoSpace Gallery core utility — pure, unit-tested.
// Reynolds number and flow regime.
export const reynolds=(rho,speed,lengthM,viscosity)=>rho*speed*lengthM/viscosity;
export const flowRegime=(re)=>re<2300?'laminar':re>4000?'turbulent':'transitional';
export const kinematicViscosity=(dynamicViscosity,rho)=>dynamicViscosity/rho;
