// PicoSpace Gallery core utility — pure, unit-tested.
// Skin depth delta = sqrt(2 rho / (omega mu)); surface resistance rho / delta.
export const skinDepthM=(resistivityOhmM,frequencyHz,relativePermeability=1)=>
  Math.sqrt(resistivityOhmM/(Math.PI*frequencyHz*4*Math.PI*1e-7*relativePermeability));
export const surfaceResistanceOhmPerSquare=(resistivityOhmM,frequencyHz,relativePermeability=1)=>
  resistivityOhmM/skinDepthM(resistivityOhmM,frequencyHz,relativePermeability);
