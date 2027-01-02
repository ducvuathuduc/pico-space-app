// PicoSpace Gallery core utility — pure, unit-tested.
// Free-electron Fermi energy EF = hbar^2/(2m)*(3*pi^2*n)^(2/3); Fermi temperature EF/kB.
export const fermiEnergy=(n,m=9.1093837015e-31)=>((1.054571817e-34**2)/(2*m))*(3*Math.PI**2*n)**(2/3);
export const fermiTemperature=(n)=>fermiEnergy(n)/1.380649e-23;
