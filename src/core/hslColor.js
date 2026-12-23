// PicoSpace Gallery core utility — pure, unit-tested.
// HSL <-> RGB conversion for exhibit accent colours.
export function hslToRgb(h,s,l){h=((h%360)+360)%360/360;const f=(p,q,t)=>{if(t<0)t+=1;if(t>1)t-=1;
if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p;};
if(s===0)return{r:l,g:l,b:l};const q=l<0.5?l*(1+s):l+s-l*s,p=2*l-q;
return{r:f(p,q,h+1/3),g:f(p,q,h),b:f(p,q,h-1/3)};}
export function rgbToHsl(r,g,b){const max=Math.max(r,g,b),min=Math.min(r,g,b),l=(max+min)/2;
if(max===min)return{h:0,s:0,l};const d=max-min;const s=l>0.5?d/(2-max-min):d/(max+min);
let h;if(max===r)h=((g-b)/d+(g<b?6:0));else if(max===g)h=(b-r)/d+2;else h=(r-g)/d+4;
return{h:h*60,s,l};}
