// PicoSpace Gallery core utility — pure, unit-tested.
// BMI for the fitness exhibit.
export const bmi=(kg,m)=>kg/(m*m);
export const bmiCategory=v=>v<18.5?'underweight':v<25?'healthy':v<30?'overweight':'obese';
export const healthyWeightRange=m=>[18.5*m*m,25*m*m];
