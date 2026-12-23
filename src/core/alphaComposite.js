// PicoSpace Gallery core utility — pure, unit-tested.
// Porter-Duff source-over alpha compositing.
export function compositeOver(fg,bg){const a=fg.a+bg.a*(1-fg.a);if(a===0)return{r:0,g:0,b:0,a:0};
const ch=(f,b)=>(f*fg.a+b*bg.a*(1-fg.a))/a;return{r:ch(fg.r,bg.r),g:ch(fg.g,bg.g),b:ch(fg.b,bg.b),a};}
export function premultiply(c){return{r:c.r*c.a,g:c.g*c.a,b:c.b*c.a,a:c.a};}
