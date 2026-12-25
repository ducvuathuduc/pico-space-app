// PicoSpace Gallery core utility — pure, unit-tested.
// US AQI categories.
export function aqiCategory(aqi){return aqi<=50?'Good':aqi<=100?'Moderate':aqi<=150?'USG':aqi<=200?'Unhealthy':aqi<=300?'Very unhealthy':'Hazardous';}
export const aqiAdvice=aqi=>aqi<=100?'Outdoor activity OK':'Reduce prolonged outdoor exertion';
