// PicoSpace Gallery core utility — pure, unit-tested.
// Magnetic force |q| v B sin(theta); circular motion radius m v / (|q| B).
export const magneticForceN=(chargeC,velocityMS,fieldT,angleDeg=90)=>
  Math.abs(chargeC)*velocityMS*fieldT*Math.sin(angleDeg*Math.PI/180);
export const cyclotronRadiusM=(massKg,velocityMS,chargeC,fieldT)=>
  massKg*velocityMS/(Math.abs(chargeC)*fieldT);
export const cyclotronAngularFreqRadS=(chargeC,massKg,fieldT)=>
  Math.abs(chargeC)*fieldT/massKg;
