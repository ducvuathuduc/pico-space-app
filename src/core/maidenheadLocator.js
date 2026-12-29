// PicoSpace Gallery core utility — pure, unit-tested.
// Maidenhead (QTH) locator: field letters, square digits, subsquare letters.
export const maidenheadLocator = (lat, lon) => {
  const adjLon = lon + 180, adjLat = lat + 90;
  const fieldLon = Math.floor(adjLon / 20);
  const fieldLat = Math.floor(adjLat / 10);
  const squareLon = Math.floor((adjLon % 20) / 2);
  const squareLat = Math.floor(adjLat % 10);
  const subLon = Math.floor(((adjLon % 2) / 2) * 24);
  const subLat = Math.floor((adjLat % 1) * 24);
  return String.fromCharCode(65 + fieldLon, 65 + fieldLat) +
    `${squareLon}${squareLat}` +
    String.fromCharCode(97 + subLon, 97 + subLat);
};
// Centre lat/lon of a 6-character locator cell.
export const maidenheadCentre = (locator) => {
  const lon = (locator.charCodeAt(0) - 65) * 20 +
    Number(locator[2]) * 2 + ((locator.charCodeAt(4) - 97) + 0.5) * (2 / 24) - 180;
  const lat = (locator.charCodeAt(1) - 65) * 10 +
    Number(locator[3]) + ((locator.charCodeAt(5) - 97) + 0.5) / 24 - 90;
  return { lat, lon };
};
