// PicoSpace Gallery core utility — pure, unit-tested.
// Fletcher-16 checksum over bytes (array-like) or a string's UTF-8 bytes.
export const fletcher16 = (input) => {
  const bytes = typeof input === 'string'
    ? new TextEncoder().encode(input) : input;
  let sum1 = 0, sum2 = 0;
  for (const b of bytes) {
    sum1 = (sum1 + b) % 255;
    sum2 = (sum2 + sum1) % 255;
  }
  return (sum2 << 8) | sum1;
};
// Check bytes that make the Fletcher-16 of data+check equal zero.
export const fletcher16CheckBytes = (input) => {
  const bytes = typeof input === 'string'
    ? new TextEncoder().encode(input) : input;
  let sum1 = 0, sum2 = 0;
  for (const b of bytes) {
    sum1 = (sum1 + b) % 255;
    sum2 = (sum2 + sum1) % 255;
  }
  const check1 = 255 - ((sum1 + sum2) % 255);
  const check2 = 255 - ((sum1 + check1) % 255);
  return [check1 % 255, check2 % 255];
};
