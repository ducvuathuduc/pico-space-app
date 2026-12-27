// PicoSpace Gallery core utility — pure, unit-tested.
// Two's complement signed integer encoding for a fixed bit width.
const checkBits = (bits) => {
  if (!Number.isInteger(bits) || bits < 1 || bits > 53) throw new RangeError('bits must be an integer in 1..53');
  return bits;
};
export const rangeForBits = (bits) => {
  checkBits(bits);
  return { min: -(2 ** (bits - 1)), max: 2 ** (bits - 1) - 1 };
};
export const encode = (value, bits) => {
  const { min, max } = rangeForBits(bits);
  if (!Number.isInteger(value) || value < min || value > max) throw new RangeError(`value ${value} out of ${bits}-bit range`);
  return value < 0 ? value + 2 ** bits : value;
};
export const decode = (unsigned, bits) => {
  checkBits(bits);
  if (!Number.isInteger(unsigned) || unsigned < 0 || unsigned >= 2 ** bits) throw new RangeError('unsigned value out of range');
  return unsigned >= 2 ** (bits - 1) ? unsigned - 2 ** bits : unsigned;
};
