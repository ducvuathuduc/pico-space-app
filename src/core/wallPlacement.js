// PicoSpace Gallery core utility — pure, unit-tested.
// Places a framed exhibit flush on a wall: offset along the wall normal
// so the frame does not z-fight, yawed to face into the room.
export function placeOnWall(wallPoint, wallNormal, offset=0.05) {
  const len=Math.hypot(wallNormal[0],wallNormal[2]);
  if (len===0) throw new RangeError('wall normal has no horizontal component');
  const nx=wallNormal[0]/len, nz=wallNormal[2]/len;
  return {
    position:[wallPoint[0]+nx*offset, wallPoint[1], wallPoint[2]+nz*offset],
    yawDeg: ((Math.atan2(nx,nz)*180/Math.PI)+360)%360,
  };
}
export function fitsOnWall(frameWidth, wallWidth, margin=0.2) {
  return frameWidth + 2*margin <= wallWidth;
}
