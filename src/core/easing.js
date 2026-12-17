// Easing curves (pure logic) for focus/selection transitions.
// Inputs are clamped to [0,1] so a late frame can never overshoot.
const clamp01=(t)=>Math.min(1,Math.max(0,Number.isFinite(t)?t:0));
export const easeLinear=(t)=>clamp01(t);
export const easeOutCubic=(t)=>1-(1-clamp01(t))**3;
export const easeInOutQuad=(t)=>{t=clamp01(t);return t<.5?2*t*t:1-((-2*t+2)**2)/2;};
export const easeOutBack=(t)=>{t=clamp01(t);const c=1.70158;return 1+(c+1)*(t-1)**3+c*(t-1)**2;};
export function lerp(a,b,t){return a+(b-a)*clamp01(t);}
export function tweenValue(from,to,elapsedMs,durationMs,ease=easeOutCubic){
  if(!(durationMs>0)) return to; return lerp(from,to,ease(elapsedMs/durationMs));}
