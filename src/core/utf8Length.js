// PicoSpace Gallery core utility — pure, unit-tested.
// UTF-8 byte accounting for payload limits, without splitting code points.
export function utf8ByteLength(str){return new TextEncoder().encode(str).length;}
export function truncateUtf8(str,maxBytes){const enc=new TextEncoder();let out='',bytes=0;
for(const ch of str){const len=enc.encode(ch).length;if(bytes+len>maxBytes)break;out+=ch;bytes+=len;}return out;}
export function codePointCount(str){return [...str].length;}
