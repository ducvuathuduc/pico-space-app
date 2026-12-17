// Grouping (pure logic): cluster exhibits for browse shelves / tour chapters.
export function groupByGeometry(exhibits){
  const groups=new Map();
  for(const e of exhibits){if(!groups.has(e.geometry))groups.set(e.geometry,[]);
    groups.get(e.geometry).push(e);}
  return [...groups.entries()].map(([geometry,items])=>({geometry,items}))
    .sort((a,b)=>a.geometry.localeCompare(b.geometry));}
export function materialTrait(e){
  if(e.material.metalness>=.7) return 'metallic';
  if(e.material.roughness<=.25) return 'glossy';
  if(e.material.flatShading) return 'faceted';
  return 'matte';}
export function groupByTrait(exhibits){
  const groups=new Map();
  for(const e of exhibits){const t=materialTrait(e);
    if(!groups.has(t))groups.set(t,[]); groups.get(t).push(e);}
  return [...groups.entries()].map(([trait,items])=>({trait,items}))
    .sort((a,b)=>b.items.length-a.items.length||a.trait.localeCompare(b.trait));}
