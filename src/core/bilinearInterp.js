// PicoSpace Gallery core utility — pure, unit-tested.
// Bilinear interpolation over a grid, for heatmap / lightmap sampling.
export function lerp(a,b,t){return a+(b-a)*t;}
export function bilinear(grid,x,y){const rows=grid.length,cols=grid[0].length;
const cx=Math.min(Math.max(x,0),cols-1),cy=Math.min(Math.max(y,0),rows-1);
const x0=Math.floor(cx),y0=Math.floor(cy);
const x1=Math.min(x0+1,cols-1),y1=Math.min(y0+1,rows-1);
const tx=cx-x0,ty=cy-y0;
return lerp(lerp(grid[y0][x0],grid[y0][x1],tx),lerp(grid[y1][x0],grid[y1][x1],tx),ty);}
export function sampleHeatmap(grid,u,v){return bilinear(grid,u*(grid[0].length-1),v*(grid.length-1));}
