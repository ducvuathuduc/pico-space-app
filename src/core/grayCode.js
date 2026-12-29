// PicoSpace Gallery core utility — pure, unit-tested.
// Binary-reflected Gray code: adjacent values differ in exactly one bit.
export const grayEncode = (n) => n ^ (n >> 1);
export const grayDecode = (g) => {
  let n = g;
  for (let shift = 1; shift < 32; shift <<= 1) n ^= n >> shift;
  return n;
};
export const hammingDistanceInts = (a, b) => {
  let x = a ^ b, count = 0;
  while (x) { count += x & 1; x >>>= 1; }
  return count;
};
