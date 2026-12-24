// PicoSpace Gallery core utility — pure, unit-tested.
// FNV-1a 32-bit hash for cache keys / dedupe fingerprints.
export function fnv1a(str){let h=0x811c9dc5;const bytes=new TextEncoder().encode(str);
for(const b of bytes){h^=b;h=Math.imul(h,0x01000193);}return h>>>0;}
export function fnv1aHex(str){return fnv1a(str).toString(16).padStart(8,'0');}
export function hashBucket(str,buckets){return fnv1a(str)%buckets;}
