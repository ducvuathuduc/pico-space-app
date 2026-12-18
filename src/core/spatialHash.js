// Uniform-grid spatial hash: insert points, query neighbours within radius.
export function createSpatialHash(cellSize=4){
  if(!(cellSize>0))throw new RangeError('cellSize must be positive');
  const cells=new Map();const key=(x,z)=>`${Math.floor(x/cellSize)},${Math.floor(z/cellSize)}`;
  return {
    insert(id,x,z){const k=key(x,z);if(!cells.has(k))cells.set(k,[]);cells.get(k).push({id,x,z});},
    queryRadius(x,z,radius){
      const out=[];const span=Math.ceil(radius/cellSize);
      const cx=Math.floor(x/cellSize),cz=Math.floor(z/cellSize);
      for(let i=cx-span;i<=cx+span;i++)for(let j=cz-span;j<=cz+span;j++)
        for(const p of cells.get(`${i},${j}`)||[])
          if(Math.hypot(p.x-x,p.z-z)<=radius)out.push(p.id);
      return out.sort();
    },
  };
}
