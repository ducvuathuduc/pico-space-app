// PicoSpace Gallery core utility — pure, unit-tested.
// Rough residential cooling estimate: 20 BTU/h per sq ft, adjusted.
export const coolingBtu = (sqft, factor = 1) => sqft * 20 * factor;
export const btuToTons = (btu) => btu / 12000;
export const btuToKw = (btu) => btu / 3412.14;
// Add ~600 BTU/h per extra occupant beyond two, ~1200 per kitchen.
export const adjustedBtu = (sqft, occupants = 2, kitchens = 0, factor = 1) =>
  coolingBtu(sqft, factor) + Math.max(0, occupants - 2) * 600 + kitchens * 1200;
