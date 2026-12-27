// PicoSpace Gallery core utility — pure, unit-tested.
export const encodedBytes = (rawBytes) => 4 * Math.ceil(rawBytes / 3);
export const paddingChars = (rawBytes) => (3 - (rawBytes % 3)) % 3;
export const decodedBytes = (encodedLength, padding = 0) =>
  (encodedLength / 4) * 3 - padding;
export const overheadRatio = (rawBytes) => encodedBytes(rawBytes) / rawBytes;
export const dataUriBytes = (rawBytes, mime = 'image/png') =>
  encodedBytes(rawBytes) + `data:${mime};base64,`.length;
