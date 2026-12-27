// PicoSpace Gallery core utility — pure, unit-tested.
// Integer base conversion helpers (bases 2..36).
const checkBase = (base) => {
  if (!Number.isInteger(base) || base < 2 || base > 36) throw new RangeError('base must be an integer in 2..36');
  return base;
};
export const toBase = (value, base) => {
  checkBase(base);
  if (!Number.isInteger(value) || value < 0) throw new RangeError('value must be a non-negative integer');
  return value.toString(base);
};
export const toBinary = (value) => toBase(value, 2);
export const toHex = (value) => toBase(value, 16);
export const parseBase = (text, base) => {
  checkBase(base);
  const v = parseInt(text, base);
  if (Number.isNaN(v)) throw new RangeError(`cannot parse ${text} in base ${base}`);
  return v;
};
export const digitCount = (value, base) => toBase(value, base).length;
