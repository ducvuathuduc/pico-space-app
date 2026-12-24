// PicoSpace Gallery core utility — pure, unit-tested.
// Magnus-formula dew point for gallery climate (HVAC) monitoring.
export function dewPointC(tempC,relativeHumidity){const a=17.27,b=237.7;
const alpha=Math.log(relativeHumidity/100)+a*tempC/(b+tempC);
return b*alpha/(a-alpha);}
export function relativeHumidity(tempC,dewPoint){const a=17.27,b=237.7;
return 100*Math.exp(a*dewPoint/(b+dewPoint)-a*tempC/(b+tempC));}
export function absoluteHumidity(tempC,rh){const svp=6.112*Math.exp(17.67*tempC/(tempC+243.5));
return 216.7*(rh/100*svp)/(273.15+tempC);}
