// Discrete text-scale steps (accessibility), clamped at both ends.
export const FONT_STEPS=[0.85,1,1.15,1.3,1.5];
export function stepFontScale(current,direction){
  let i=FONT_STEPS.reduce((best,s,idx)=>Math.abs(s-current)<Math.abs(FONT_STEPS[best]-current)?idx:best,0);
  i=Math.min(FONT_STEPS.length-1,Math.max(0,i+Math.sign(direction)));
  return FONT_STEPS[i];
}
export function fontScaleLabel(scale){return `${Math.round(scale*100)}%`;}
