// PicoSpace Gallery core utility — pure, unit-tested.
// Proper segment-segment intersection including endpoint touches.
const orient=(a,b,c)=>Math.sign((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x));
const onSeg=(a,b,c)=>b.x>=Math.min(a.x,c.x)&&b.x<=Math.max(a.x,c.x)&&b.y>=Math.min(a.y,c.y)&&b.y<=Math.max(a.y,c.y);
export function segmentsIntersect(p1,p2,p3,p4){const o1=orient(p1,p2,p3),o2=orient(p1,p2,p4),o3=orient(p3,p4,p1),o4=orient(p3,p4,p2);
if(o1!==o2&&o3!==o4)return true;
return (o1===0&&onSeg(p1,p3,p2))||(o2===0&&onSeg(p1,p4,p2))||(o3===0&&onSeg(p3,p1,p4))||(o4===0&&onSeg(p3,p2,p4));}
