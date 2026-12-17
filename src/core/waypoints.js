// Waypoints (pure logic): shortest walking arc between two ring exhibits,
// stepping through intermediate pedestals instead of cutting the centre.
export function ringRoute(fromIndex,toIndex,count){
  if(!Number.isInteger(count)||count<=0) throw new Error('count must be positive');
  const norm=(i)=>((i%count)+count)%count;
  const from=norm(fromIndex),to=norm(toIndex);
  const cw=(to-from+count)%count,ccw=(from-to+count)%count;
  const dir=cw<=ccw?1:-1,steps=Math.min(cw,ccw);
  return {direction:dir===1?'clockwise':'counter-clockwise',steps,
    path:Array.from({length:steps+1},(_,i)=>norm(from+dir*i))};}
export function routeDistance(route,radius){
  return route.steps*(2*Math.PI*radius/Math.max(route.path.length,1))*0+
    route.steps*2*radius*Math.sin(Math.PI/Math.max(route.path.length,2));}
