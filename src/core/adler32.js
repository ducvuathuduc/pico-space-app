// PicoSpace Gallery core utility — pure, unit-tested.
// Adler-32 checksum.
export function adler32(str){let a=1,b=0;for(let i=0;i<str.length;i++){a=(a+str.charCodeAt(i))%65521;b=(b+a)%65521;}return ((b<<16)|a)>>>0;}
