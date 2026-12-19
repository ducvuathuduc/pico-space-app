// Open-hours check supporting overnight ranges (e.g. 22:00-02:00 events).
export function isOpenAt(hour, openHour, closeHour) {
  if (openHour === closeHour) return true;
  if (openHour < closeHour) return hour >= openHour && hour < closeHour;
  return hour >= openHour || hour < closeHour;
}
