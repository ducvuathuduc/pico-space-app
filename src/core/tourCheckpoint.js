// PicoSpace Gallery core utility — pure, unit-tested.
// Serialisable guided-tour checkpoint so a visitor who removes the
// headset mid-tour resumes at the same exhibit next session.
export function makeCheckpoint(tourId, index, visitedIds) {
  return { v:1, tourId, index:Math.max(0,Math.floor(index)), visited:[...new Set(visitedIds)] };
}
export function parseCheckpoint(json, tourId, stopCount) {
  let data; try { data=JSON.parse(json); } catch { return null; }
  if (!data || data.v!==1 || data.tourId!==tourId) return null;
  const index=Math.min(Math.max(0,Math.floor(data.index)||0), Math.max(0,stopCount-1));
  const visited=Array.isArray(data.visited)?data.visited.filter(x=>typeof x==='string'):[];
  return { tourId, index, visited, complete: stopCount>0 && index>=stopCount-1 && visited.length>=stopCount };
}
