// PicoSpace Gallery core utility — pure, unit-tested.
// Rankine Ka=(1-sin phi)/(1+sin phi), Kp reciprocal; active force 0.5*Ka*gamma*H^2.
export const rankineKa=(phiDeg)=>{const s=Math.sin(phiDeg*Math.PI/180);return (1-s)/(1+s);};
export const rankineKp=(phiDeg)=>1/rankineKa(phiDeg);
export const activeEarthForce=(ka,gamma,h)=>0.5*ka*gamma*h*h;
