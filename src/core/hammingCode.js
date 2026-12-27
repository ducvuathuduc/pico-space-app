// PicoSpace Gallery core utility — pure, unit-tested.
// Hamming distance and even-parity helpers for bit strings/arrays.
const toBits = (x) => (typeof x === 'string' ? [...x].map(Number) : [...x]);
export const hammingDistance = (a, b) => {
  const x = toBits(a), y = toBits(b);
  if (x.length !== y.length) throw new RangeError('inputs must have equal length');
  return x.reduce((n, bit, i) => n + (bit !== y[i] ? 1 : 0), 0);
};
export const parityBit = (bits) => toBits(bits).reduce((a, b) => a + b, 0) % 2;
export const hasEvenParity = (bits) => parityBit(bits) === 0;
export const withParityBit = (bits) => [...toBits(bits), parityBit(bits)];
