// Bounded visit trail; revisiting an exhibit moves it to the front.
export function createTrail(limit=8){
  if(!(limit>=1))throw new RangeError('limit must be >= 1');
  let items=[];
  return {
    visit(id){items=[id,...items.filter(i=>i!==id)].slice(0,limit);},
    list(){return [...items];},
    back(){return items[1]??null;},
    clear(){items=[];},
    get size(){return items.length;},
  };
}
