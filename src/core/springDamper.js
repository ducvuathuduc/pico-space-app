// Spring-damper integrator for panels that follow the visitor smoothly.
export function createSpring({stiffness=60,damping=14,value=0}={}){
  let x=value,v=0;
  return {
    step(target,dt){
      if(!(dt>0))return x;
      const accel=stiffness*(target-x)-damping*v;
      v+=accel*dt;x+=v*dt;return x;
    },
    get value(){return x;},get velocity(){return v;},
    snap(to){x=to;v=0;},
  };
}
