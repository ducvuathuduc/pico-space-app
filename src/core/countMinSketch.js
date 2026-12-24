// PicoSpace Gallery core utility — pure, unit-tested.
// Count-min sketch: approximate exhibit view counts in bounded memory.
function hash(str,seed){let h=seed>>>0;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,0x01000193);}
return h>>>0;}
export class CountMinSketch{constructor(width=1024,depth=4){this.width=width;this.depth=depth;
this.table=Array.from({length:depth},()=>new Uint32Array(width));}
add(key,count=1){for(let d=0;d<this.depth;d++)this.table[d][hash(String(key),d*0x9e3779b1)%this.width]+=count;}
estimate(key){let min=Infinity;for(let d=0;d<this.depth;d++)min=Math.min(min,this.table[d][hash(String(key),d*0x9e3779b1)%this.width]);return min;}}
