// PicoSpace Gallery core utility — pure, unit-tested.
// Radioactive half-life decay and activity.
export const remainingFraction=(elapsed,halfLife)=>0.5**(elapsed/halfLife);
export const remainingAmount=(initial,elapsed,halfLife)=>initial*remainingFraction(elapsed,halfLife);
export const decayConstant=(halfLife)=>Math.LN2/halfLife;
export const halfLivesElapsed=(elapsed,halfLife)=>elapsed/halfLife;
