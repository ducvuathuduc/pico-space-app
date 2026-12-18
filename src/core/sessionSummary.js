// Aggregates a visitor event log into headline session numbers.
export function summarizeSession(events){
  const viewed=new Set();let selects=0,favourites=0,teleports=0;
  for(const e of events){
    if(e.type==='view'&&e.id)viewed.add(e.id);
    else if(e.type==='select')selects++;
    else if(e.type==='favourite')favourites++;
    else if(e.type==='teleport')teleports++;
  }
  return {uniqueViewed:viewed.size,selects,favourites,teleports,totalEvents:events.length};
}
