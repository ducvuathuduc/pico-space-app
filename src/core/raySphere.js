// PicoSpace Gallery core utility — pure, unit-tested.
export function raySphere(o,d,c,r){const ox=o.x-c.x,oy=o.y-c.y,oz=o.z-c.z;const b=ox*d.x+oy*d.y+oz*d.z;const cc=ox*ox+oy*oy+oz*oz-r*r;const disc=b*b-cc;if(disc<0)return null;const t=-b-Math.sqrt(disc);return t>=0?t:(-b+Math.sqrt(disc)>=0?-b+Math.sqrt(disc):null);}
