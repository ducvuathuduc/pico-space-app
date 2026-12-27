// PicoSpace Gallery core utility — pure, unit-tested.
export const futureCost = (amount, rate, years) => amount * (1 + rate) ** years;
export const realValue = (amount, rate, years) => amount / (1 + rate) ** years;
export const purchasingPowerLoss = (rate, years) => 1 - 1 / (1 + rate) ** years;
// Years for prices to double at a constant inflation rate (rule of 72 exact form).
export const doublingYears = (rate) => Math.log(2) / Math.log(1 + rate);
