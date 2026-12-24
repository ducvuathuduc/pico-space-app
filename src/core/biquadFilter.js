// PicoSpace Gallery core utility — pure, unit-tested.
// RBJ audio EQ cookbook biquad coefficients (lowpass/highpass/peaking).
function coeffs(b0,b1,b2,a0,a1,a2){return {b0:b0/a0,b1:b1/a0,b2:b2/a0,a1:a1/a0,a2:a2/a0};}
export function lowpassCoeffs(freq,sampleRate,q=Math.SQRT1_2){const w=2*Math.PI*freq/sampleRate;
const alpha=Math.sin(w)/(2*q),cos=Math.cos(w);
return coeffs((1-cos)/2,1-cos,(1-cos)/2,1+alpha,-2*cos,1-alpha);}
export function highpassCoeffs(freq,sampleRate,q=Math.SQRT1_2){const w=2*Math.PI*freq/sampleRate;
const alpha=Math.sin(w)/(2*q),cos=Math.cos(w);
return coeffs((1+cos)/2,-(1+cos),(1+cos)/2,1+alpha,-2*cos,1-alpha);}
export function dcGain(c){return (c.b0+c.b1+c.b2)/(1+c.a1+c.a2);}
export function applyBiquad(c,samples){const out=[];let x1=0,x2=0,y1=0,y2=0;
for(const x of samples){const y=c.b0*x+c.b1*x1+c.b2*x2-c.a1*y1-c.a2*y2;out.push(y);x2=x1;x1=x;y2=y1;y1=y;}return out;}
