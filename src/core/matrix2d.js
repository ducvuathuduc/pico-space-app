// PicoSpace Gallery core utility — pure, unit-tested.
// 2D affine matrices [a,b,c,d,e,f] for minimap / panel transforms.
export function identity2d(){return [1,0,0,1,0,0];}
export function multiply2d(m,n){return [m[0]*n[0]+m[2]*n[1],m[1]*n[0]+m[3]*n[1],m[0]*n[2]+m[2]*n[3],m[1]*n[2]+m[3]*n[3],m[0]*n[4]+m[2]*n[5]+m[4],m[1]*n[4]+m[3]*n[5]+m[5]];}
export function apply2d(m,x,y){return {x:m[0]*x+m[2]*y+m[4],y:m[1]*x+m[3]*y+m[5]};}
export function determinant2d(m){return m[0]*m[3]-m[1]*m[2];}
export function invert2d(m){const det=determinant2d(m);if(det===0)throw new RangeError('singular');
return [m[3]/det,-m[1]/det,-m[2]/det,m[0]/det,(m[2]*m[5]-m[3]*m[4])/det,(m[1]*m[4]-m[0]*m[5])/det];}
export function rotation2d(rad){const c=Math.cos(rad),s=Math.sin(rad);return [c,s,-s,c,0,0];}
