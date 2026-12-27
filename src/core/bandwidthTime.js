// PicoSpace Gallery core utility — pure, unit-tested.
// Transfer time and bandwidth-delay product.
export const transferSeconds = (bytes, bitsPerSecond) => bytes * 8 / bitsPerSecond;
export const bandwidthDelayProductBytes = (bitsPerSecond, roundTripSeconds) =>
  bitsPerSecond * roundTripSeconds / 8;
export const requiredBitsPerSecond = (bytes, seconds) => bytes * 8 / seconds;
export const throughputBytesPerSecond = (bytes, seconds) => bytes / seconds;
