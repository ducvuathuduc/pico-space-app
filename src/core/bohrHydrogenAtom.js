// PicoSpace Gallery core utility — pure, unit-tested.
// Bohr model: r_n = a0*n^2, E_n = -13.6/n^2 eV, orbital speed v1/n.
export const BOHR_RADIUS=5.29177210903e-11;
export const bohrRadius=(n)=>BOHR_RADIUS*n*n;
export const bohrEnergyEv=(n)=>-13.605693122994/(n*n);
export const bohrSpeed=(n)=>2187691.26364/n;
