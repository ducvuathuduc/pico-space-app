// PicoSpace Gallery core utility — pure, unit-tested.
// Pump affinity: Q~N, H~N^2, P~N^3 with impeller speed; specific speed.
export const pumpFlowAtSpeed=(q1,n1,n2)=>q1*n2/n1;
export const pumpHeadAtSpeed=(h1,n1,n2)=>h1*(n2/n1)**2;
export const pumpPowerAtSpeed=(p1,n1,n2)=>p1*(n2/n1)**3;
