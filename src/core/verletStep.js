// PicoSpace Gallery core utility — pure, unit-tested.
// Position-Verlet step: implicit velocity from previous position.
export function verletStep(pos,prev,accel,dt){return{x:2*pos.x-prev.x+accel.x*dt*dt,y:2*pos.y-prev.y+accel.y*dt*dt,z:2*pos.z-prev.z+accel.z*dt*dt};}
export function verletVelocity(pos,prev,dt){return{x:(pos.x-prev.x)/dt,y:(pos.y-prev.y)/dt,z:(pos.z-prev.z)/dt};}
