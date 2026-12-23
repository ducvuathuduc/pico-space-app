// PicoSpace Gallery core utility — pure, unit-tested.
// sRGB electro-optical transfer function both ways.
export function srgbToLinear(c){return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4;}
export function linearToSrgb(c){return c<=0.0031308?12.92*c:1.055*c**(1/2.4)-0.055;}
export function gammaCorrect(c,gamma=2.2){return c**(1/gamma);}
