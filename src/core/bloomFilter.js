// PicoSpace Gallery core utility — pure, unit-tested.
// Bloom filter membership for large visited/seen ID sets where a rare
// false positive is acceptable but false negatives are not.
function fnv1a(str, seed) {
  let hash = seed >>> 0;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}
export function createBloomFilter({ bits = 1024, hashes = 4 } = {}) {
  const table = new Uint8Array(Math.ceil(bits / 8));
  let count = 0;
  const positions = (value) => {
    const h1 = fnv1a(value, 0x811c9dc5);
    const h2 = fnv1a(value, 0x01000193) | 1;
    return Array.from({ length: hashes }, (_, i) => (h1 + i * h2) % bits);
  };
  return {
    add(value) {
      for (const p of positions(value)) table[p >> 3] |= 1 << (p & 7);
      count++;
    },
    has(value) {
      return positions(value).every((p) => (table[p >> 3] >> (p & 7)) & 1);
    },
    get count() { return count; },
  };
}
