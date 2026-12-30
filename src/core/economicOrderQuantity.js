// PicoSpace Gallery core utility — pure, unit-tested.
// EOQ = sqrt(2 D S / H); total annual cost at a given order quantity.
export const economicOrderQuantity = (annualDemand, orderCost, holdingCostPerUnitYear) =>
  Math.sqrt(2*annualDemand*orderCost/holdingCostPerUnitYear);
export const totalInventoryCost = (annualDemand, orderCost, holdingCostPerUnitYear, orderQty) =>
  (annualDemand/orderQty)*orderCost+(orderQty/2)*holdingCostPerUnitYear;
export const ordersPerYear = (annualDemand, orderQty) => annualDemand/orderQty;
