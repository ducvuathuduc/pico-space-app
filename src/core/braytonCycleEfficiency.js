// PicoSpace Gallery core utility — pure, unit-tested.
// Air-standard Brayton (gas turbine) efficiency eta = 1 - rp^(-(gamma-1)/gamma).
export const braytonEfficiency=(pressureRatio,gamma=1.4)=>
  1-pressureRatio**(-(gamma-1)/gamma);
export const pressureRatioFromBraytonEfficiency=(efficiency,gamma=1.4)=>
  (1-efficiency)**(-gamma/(gamma-1));
