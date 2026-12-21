// PicoSpace Gallery core utility — pure, unit-tested.

// A* over a floor-plan grid ('.' walkable, '#' blocked) so the guided tour
// can route visitors around pedestals instead of through them.
export function findPath(grid, start, goal) {
  const rows = grid.length, cols = rows ? grid[0].length : 0;
  const inside = (x,y) => x>=0 && y>=0 && x<cols && y<rows && grid[y][x] !== '#';
  if (!inside(start.x,start.y) || !inside(goal.x,goal.y)) return null;
  const key = (x,y) => y*cols+x;
  const h = (x,y) => Math.abs(x-goal.x) + Math.abs(y-goal.y);
  const open = [{x:start.x, y:start.y, g:0, f:h(start.x,start.y)}];
  const cameFrom = new Map(), gScore = new Map([[key(start.x,start.y), 0]]);
  while (open.length) {
    open.sort((a,b) => a.f-b.f);
    const cur = open.shift();
    if (cur.x === goal.x && cur.y === goal.y) {
      const path = [{x:cur.x,y:cur.y}];
      let k = key(cur.x,cur.y);
      while (cameFrom.has(k)) { const p = cameFrom.get(k); path.unshift(p); k = key(p.x,p.y); }
      return path;
    }
    for (const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nx = cur.x+dx, ny = cur.y+dy;
      if (!inside(nx,ny)) continue;
      const g = cur.g + 1;
      if (g < (gScore.get(key(nx,ny)) ?? Infinity)) {
        gScore.set(key(nx,ny), g);
        cameFrom.set(key(nx,ny), {x:cur.x, y:cur.y});
        open.push({x:nx, y:ny, g, f:g+h(nx,ny)});
      }
    }
  }
  return null;
}
export function pathSteps(path) { return path ? path.length - 1 : null; }
