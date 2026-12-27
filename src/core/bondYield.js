// PicoSpace Gallery core utility — pure, unit-tested.
export const currentYield = (annualCoupon, price) => annualCoupon / price;
// Approximate yield to maturity: (C + (F-P)/n) / ((F+P)/2).
export const approxYtm = (annualCoupon, face, price, years) =>
  (annualCoupon + (face - price) / years) / ((face + price) / 2);
export const premiumDiscount = (face, price) => (price - face) / face;
export const couponPayment = (face, couponRate, paymentsPerYear = 2) =>
  (face * couponRate) / paymentsPerYear;
