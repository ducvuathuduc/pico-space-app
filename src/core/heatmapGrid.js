// Floor heatmap: counts dwell samples per square cell, reports hottest cell.
export function createHeatmap(cellSize=2){
  if(!(cellSize>0))throw new RangeError('cellSize must be positive');
  const cells=new Map();const key=(x,z)=>`${Math.floor(x/cellSize)},${Math.floor(z/cellSize)}`;
  return {
    sample(x,z){const k=key(x,z);cells.set(k,(cells.get(k)||0)+1);},
    countAt(x,z){return cells.get(key(x,z))||0;},
    hottest(){let best=null;for(const[k,v]of cells)if(!best||v>best.count)best={cell:k,count:v};return best;},
    get cellCount(){return cells.size;},
  };
}
