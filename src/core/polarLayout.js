// PicoSpace Gallery core utility — pure, unit-tested.
// Even polar placement of exhibits around the gallery centre.
export function polarPoint(radius,angleRad,center={x:0,y:0}){return{x:center.x+radius*Math.cos(angleRad),y:center.y+radius*Math.sin(angleRad)};}
export function ringLayout(count,radius,startAngle=0){return Array.from({length:count},(_,i)=>polarPoint(radius,startAngle+2*Math.PI*i/count));}
export function arcSpacing(radius,count){return count>0?2*Math.PI*radius/count:0;}
