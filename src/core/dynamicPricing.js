// PicoSpace Gallery core utility — pure, unit-tested.
// Constant-elasticity demand and revenue-maximising price checks.
export function demandAt(baseDemand,basePrice,price,elasticity){return baseDemand*(price/basePrice)**elasticity;}
export function revenueAt(baseDemand,basePrice,price,elasticity){return price*demandAt(baseDemand,basePrice,price,elasticity);}
export function surgePrice(basePrice,occupancyRatio,maxSurge=1.5){const r=Math.min(1,Math.max(0,occupancyRatio));
return basePrice*(1+(maxSurge-1)*r*r);}
