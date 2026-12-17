// Ratings (pure logic): 1-5 stars per exhibit, re-rating replaces.
export function createRatings(){
  const map=new Map();
  return {rate(id,stars){if(!Number.isInteger(stars)||stars<1||stars>5)
      throw new Error('stars must be an integer 1-5'); map.set(id,stars); return stars;},
    get(id){return map.get(id)??null;}, remove(id){map.delete(id);},
    average(){const v=[...map.values()];return v.length?v.reduce((a,b)=>a+b,0)/v.length:0;},
    distribution(){const d={1:0,2:0,3:0,4:0,5:0};for(const v of map.values())d[v]++;return d;},
    topRated(limit=3){return [...map.entries()].map(([id,stars])=>({id,stars}))
      .sort((a,b)=>b.stars-a.stars||a.id.localeCompare(b.id)).slice(0,limit);},
    get size(){return map.size;}};}
