// PicoSpace Gallery core utility — pure, unit-tested.
// Brier score mean squared error of probabilistic forecasts; skill vs climatology.
export const brierScore=(probs,outcomes)=>probs.reduce((s,p,i)=>s+(p-outcomes[i])**2,0)/probs.length;
export const brierSkill=(bs,bsRef)=>1-bs/bsRef;
