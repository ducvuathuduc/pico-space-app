// PicoSpace Gallery core utility — pure, unit-tested.
// BLEU: brevity penalty * geometric mean of n-gram precisions (corpus form).
export const brevityPenalty=(candLen,refLen)=>candLen>refLen?1:Math.exp(1-refLen/candLen);
export const bleuScore=(precisions,candLen,refLen)=>brevityPenalty(candLen,refLen)*Math.exp(precisions.reduce((s,p)=>s+Math.log(p),0)/precisions.length);
