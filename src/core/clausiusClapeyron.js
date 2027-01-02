// PicoSpace Gallery core utility — pure, unit-tested.
// Clausius-Clapeyron: ln(P2/P1) = -dHvap/R*(1/T2-1/T1); solve P2 from P1.
export const vaporPressureRatio=(dhvap,t1,t2)=>Math.exp(-dhvap/8.314462618*(1/t2-1/t1));
export const vaporPressureAt=(p1,dhvap,t1,t2)=>p1*vaporPressureRatio(dhvap,t1,t2);
