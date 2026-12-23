// PicoSpace Gallery core utility — pure, unit-tested.
// Economic order quantity and reorder point for the gift shop.
export function economicOrderQuantity(annualDemand,orderCost,holdingCostPerUnit){return Math.sqrt(2*annualDemand*orderCost/holdingCostPerUnit);}
export function reorderPoint(dailyDemand,leadTimeDays,safetyStock=0){return dailyDemand*leadTimeDays+safetyStock;}
export function safetyStock(z,demandSd,leadTimeDays){return z*demandSd*Math.sqrt(leadTimeDays);}
