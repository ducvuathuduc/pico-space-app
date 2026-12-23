// PicoSpace Gallery core utility — pure, unit-tested.
// Near-uniform points on a unit sphere (golden-angle spiral).
export function fibonacciSphere(count){const ga=Math.PI*(3-Math.sqrt(5));return Array.from({length:count},(_,i)=>{
const y=count===1?0:1-(i/(count-1))*2;const rad=Math.sqrt(Math.max(0,1-y*y));const th=ga*i;
return{x:Math.cos(th)*rad,y,z:Math.sin(th)*rad};});}
