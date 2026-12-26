// PicoSpace Gallery core utility — pure, unit-tested.
// Quadratic discriminant and roots.
export const discriminant=(a,b,c)=>b*b-4*a*c;
export const quadraticRoots=(a,b,c)=>{const d=discriminant(a,b,c);if(d<0)return[];if(d===0)return[-b/(2*a)];const s=Math.sqrt(d);return[(-b-s)/(2*a),(-b+s)/(2*a)];};
export const vertexX=(a,b)=>-b/(2*a);
