// PicoSpace Gallery core utility — pure, unit-tested.
// Unsigned LEB128 variable-length integer encoding.
export const encodeVarint = (value) => {
  if (!Number.isSafeInteger(value) || value < 0)
    throw new RangeError('non-negative safe integer required');
  const out = [];
  let v = value;
  do {
    let byte = v % 128;
    v = Math.floor(v / 128);
    if (v > 0) byte |= 0x80;
    out.push(byte);
  } while (v > 0);
  return out;
};
export const decodeVarint = (bytes, offset = 0) => {
  let value = 0, shift = 0, i = offset;
  for (;;) {
    const byte = bytes[i++];
    value += (byte & 0x7f) * 2 ** shift;
    if ((byte & 0x80) === 0) break;
    shift += 7;
  }
  return { value, bytesRead: i - offset };
};
// Zigzag maps signed integers to unsigned: 0,-1,1,-2,2 -> 0,1,2,3,4.
export const zigzagEncode = (n) => (n >= 0 ? 2 * n : -2 * n - 1);
export const zigzagDecode = (n) => (n % 2 === 0 ? n / 2 : -(n + 1) / 2);
