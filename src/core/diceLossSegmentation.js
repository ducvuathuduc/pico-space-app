// PicoSpace Gallery core utility — pure, unit-tested.
// Dice coefficient 2|A&B|/(|A|+|B|); Dice loss = 1 - coefficient.
export const diceCoefficient=(intersection,a,b)=>2*intersection/(a+b);
export const diceLoss=(intersection,a,b)=>1-diceCoefficient(intersection,a,b);
