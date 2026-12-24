// PicoSpace Gallery core utility — pure, unit-tested.
// RGB <-> CMYK for exporting the printed exhibit catalogue.
export function rgbToCmyk(r,g,b){const rn=r/255,gn=g/255,bn=b/255;const k=1-Math.max(rn,gn,bn);
if(k===1)return {c:0,m:0,y:0,k:1};return {c:(1-rn-k)/(1-k),m:(1-gn-k)/(1-k),y:(1-bn-k)/(1-k),k};}
export function cmykToRgb(c,m,y,k){return {r:Math.round(255*(1-c)*(1-k)),g:Math.round(255*(1-m)*(1-k)),b:Math.round(255*(1-y)*(1-k))};}
export function inkCoverage(c,m,y,k){return c+m+y+k;}
