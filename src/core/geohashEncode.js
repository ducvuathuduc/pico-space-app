// PicoSpace Gallery core utility — pure, unit-tested.
const BASE32 = '0123456789bcdefghjkmnpqrstuvwxyz';
// Standard geohash encoding of lat/lon to the given precision.
export const geohashEncode = (lat, lon, precision = 12) => {
  let latRange = [-90, 90], lonRange = [-180, 180];
  let hash = '', bits = 0, bitCount = 0, even = true;
  while (hash.length < precision) {
    const range = even ? lonRange : latRange;
    const mid = (range[0] + range[1]) / 2;
    const value = even ? lon : lat;
    if (value >= mid) { bits = (bits << 1) | 1; range[0] = mid; }
    else { bits = bits << 1; range[1] = mid; }
    even = !even;
    if (++bitCount === 5) {
      hash += BASE32[bits];
      bits = 0; bitCount = 0;
    }
  }
  return hash;
};
// Centre of the cell a geohash names.
export const geohashDecode = (hash) => {
  let latRange = [-90, 90], lonRange = [-180, 180], even = true;
  for (const ch of hash) {
    const bits = BASE32.indexOf(ch);
    if (bits < 0) throw new RangeError(`bad geohash char: ${ch}`);
    for (let mask = 16; mask > 0; mask >>= 1) {
      const range = even ? lonRange : latRange;
      const mid = (range[0] + range[1]) / 2;
      if (bits & mask) range[0] = mid; else range[1] = mid;
      even = !even;
    }
  }
  return {
    lat: (latRange[0] + latRange[1]) / 2,
    lon: (lonRange[0] + lonRange[1]) / 2,
  };
};
