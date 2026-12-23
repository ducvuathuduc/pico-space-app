// PicoSpace Gallery core utility — pure, unit-tested.
// Break-even analysis for gallery ticket / merch pricing.
export function breakEvenUnits(fixedCost,price,variableCost){const m=price-variableCost;return m<=0?Infinity:fixedCost/m;}
export function contributionMargin(price,variableCost){return price-variableCost;}
export function profitAt(units,fixedCost,price,variableCost){return units*(price-variableCost)-fixedCost;}
