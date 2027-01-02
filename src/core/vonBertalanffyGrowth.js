// PicoSpace Gallery core utility — pure, unit-tested.
// von Bertalanffy length L(t)=Linf*(1-exp(-K*(t-t0))) used in fisheries.
export const vonBertalanffyLength=(linf,k,t0,t)=>linf*(1-Math.exp(-k*(t-t0)));
export const vonBertalanffyAge=(linf,k,t0,l)=>t0-Math.log(1-l/linf)/k;
