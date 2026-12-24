// PicoSpace Gallery core utility — pure, unit-tested.
// CRC-32 (IEEE) for verifying downloaded exhibit assets / catalogue payloads.
const TABLE=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
export function crc32(data){const bytes=typeof data==='string'?new TextEncoder().encode(data):data;let c=0xFFFFFFFF;for(const b of bytes)c=TABLE[(c^b)&0xFF]^(c>>>8);return (c^0xFFFFFFFF)>>>0;}
export function crc32Hex(data){return crc32(data).toString(16).padStart(8,'0');}
export function verifyCrc32(data,expected){return crc32(data)===(typeof expected==='string'?parseInt(expected,16):expected)>>>0;}
