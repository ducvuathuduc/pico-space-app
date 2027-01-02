// PicoSpace Gallery core utility — pure, unit-tested.
// Calculated osmolality = 2*Na + glucose/18 + BUN/2.8 (+ ethanol/4.6); osmolal gap.
export const serumOsmolality=(na,glucose,bun,ethanol=0)=>2*na+glucose/18+bun/2.8+ethanol/4.6;
export const osmolalGap=(measured,calculated)=>measured-calculated;
