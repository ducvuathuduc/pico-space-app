// Maps gallery world XZ onto a square minimap, north = -Z, clamped to edges.
export function worldToMinimap(x,z,{minX=-10,maxX=10,minZ=-10,maxZ=10,size=200}={}){
  const clamp01=v=>Math.min(1,Math.max(0,v));
  return {px:+(clamp01((x-minX)/(maxX-minX))*size).toFixed(2),
          py:+(clamp01((z-minZ)/(maxZ-minZ))*size).toFixed(2)};
}
export function minimapHeading(yawRad){return +(((yawRad*180/Math.PI)%360+360)%360).toFixed(2);}
