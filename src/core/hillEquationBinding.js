// PicoSpace Gallery core utility — pure, unit-tested.
// Cooperative binding: fraction bound = L^n / (K^n + L^n), K = half-saturation
 // concentration, n = Hill coefficient (n > 1 positive cooperativity).
export const hillFractionalSaturation=(ligand,halfSaturation,hillN)=>
  ligand**hillN/(halfSaturation**hillN+ligand**hillN);
export const ligandForFraction=(halfSaturation,hillN,fraction)=>
  halfSaturation*(fraction/(1-fraction))**(1/hillN);
