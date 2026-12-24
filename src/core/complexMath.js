// PicoSpace Gallery core utility — pure, unit-tested.
// Complex arithmetic used by the audio DSP helpers.
export const complex=(re,im=0)=>({re,im});
export function addComplex(a,b){return complex(a.re+b.re,a.im+b.im);}
export function multiplyComplex(a,b){return complex(a.re*b.re-a.im*b.im,a.re*b.im+a.im*b.re);}
export function divideComplex(a,b){const d=b.re*b.re+b.im*b.im;if(d===0)throw new RangeError('divide by zero');
return complex((a.re*b.re+a.im*b.im)/d,(a.im*b.re-a.re*b.im)/d);}
export function absComplex(a){return Math.hypot(a.re,a.im);}
export function argComplex(a){return Math.atan2(a.im,a.re);}
export function conjugate(a){return complex(a.re,-a.im);}
