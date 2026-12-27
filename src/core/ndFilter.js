// PicoSpace Gallery core utility — pure, unit-tested.
// ND factor to stops: ND64 = 6 stops.
export const stopsFromFactor = (factor) => Math.log2(factor);
export const factorFromStops = (stops) => 2 ** stops;
export const shutterWithNdSec = (baseSec, factor) => baseSec * factor;
// Aperture that gives the same exposure after adding `stops` of ND.
export const apertureWithNd = (fNumber, stops) => fNumber / 2 ** (stops / 2);
