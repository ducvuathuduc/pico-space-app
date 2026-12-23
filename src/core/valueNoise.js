// PicoSpace Gallery core utility — pure, unit-tested.
// Deterministic value noise with smoothstep interpolation.
const hash=(x,y,seed)=>{let h=Math.sin(x*127.1+y*311.7+seed*74.7)*43758.5453;return h-Math.floor(h);};
const smooth=(t)=>t*t*(3-2*t);
export function valueNoise2d(x,y,seed=0){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;
const a=hash(xi,yi,seed),b=hash(xi+1,yi,seed),c=hash(xi,yi+1,seed),d=hash(xi+1,yi+1,seed);
const u=smooth(xf),v=smooth(yf);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
export function fbm2d(x,y,octaves=4,seed=0){let s=0,amp=0.5,f=1,norm=0;
for(let i=0;i<octaves;i++){s+=amp*valueNoise2d(x*f,y*f,seed+i);norm+=amp;amp*=0.5;f*=2;}return s/norm;}
