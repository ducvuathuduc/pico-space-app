// PicoSpace Gallery core utility — pure, unit-tested.
// Roche limit in primary radii: rigid 1.26, fluid 2.44, scaled by the
// cube root of the primary/satellite density ratio.
export const rigidRocheLimit=(primaryRadius,densityPrimary,densitySatellite)=>
  1.26*primaryRadius*Math.cbrt(densityPrimary/densitySatellite);
export const fluidRocheLimit=(primaryRadius,densityPrimary,densitySatellite)=>
  2.44*primaryRadius*Math.cbrt(densityPrimary/densitySatellite);
export const insideRocheLimit=(distance,primaryRadius,densityPrimary,densitySatellite)=>
  distance<fluidRocheLimit(primaryRadius,densityPrimary,densitySatellite);
