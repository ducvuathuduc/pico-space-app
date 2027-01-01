// PicoSpace Gallery core utility — pure, unit-tested.
// Air-standard Otto (spark-ignition) efficiency eta = 1 - r^(1-gamma).
export const ottoEfficiency=(compressionRatio,gamma=1.4)=>1-compressionRatio**(1-gamma);
export const compressionRatioFromOttoEfficiency=(efficiency,gamma=1.4)=>
  (1-efficiency)**(1/(1-gamma));
