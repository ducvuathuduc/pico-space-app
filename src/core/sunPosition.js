// PicoSpace Gallery core utility — pure, unit-tested.
// Simple solar position for the gallery skylight: elevation peaks at
// noon, azimuth sweeps east to west, daylight factor drives intensity.
export function sunAngles(hour) {
  const h=((hour%24)+24)%24;
  const dayProgress=(h-6)/12; // 06:00 sunrise, 18:00 sunset
  const elevationDeg=Math.sin(Math.PI*dayProgress)*65;
  const azimuthDeg=90+dayProgress*180;
  return { elevationDeg, azimuthDeg, isDay: elevationDeg>0 };
}
export function daylightFactor(hour) {
  const { elevationDeg }=sunAngles(hour);
  return Math.min(1,Math.max(0,Math.sin(elevationDeg*Math.PI/180)));
}
