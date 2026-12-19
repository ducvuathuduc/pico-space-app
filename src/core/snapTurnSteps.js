// Plan discrete snap turns (comfort default 30 degrees) toward a heading.
export function snapSteps(currentDeg, targetDeg, stepDeg = 30) {
  let diff = ((targetDeg - currentDeg + 540) % 360) - 180;
  const steps = Math.round(diff / stepDeg);
  return { steps, finalDeg: ((currentDeg + steps * stepDeg) % 360 + 360) % 360 };
}
