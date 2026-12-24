// PicoSpace Gallery core utility — pure, unit-tested.
// NOAA heat index / wind chill for outdoor ticket-queue comfort notices.
export function heatIndexF(tempF,rh){if(tempF<80)return tempF;
const T=tempF,R=rh;
return -42.379+2.04901523*T+10.14333127*R-0.22475541*T*R-0.00683783*T*T
-0.05481717*R*R+0.00122874*T*T*R+0.00085282*T*R*R-0.00000199*T*T*R*R;}
export function windChillF(tempF,windMph){if(tempF>50||windMph<3)return tempF;
return 35.74+0.6215*tempF-35.75*windMph**0.16+0.4275*tempF*windMph**0.16;}
export function feelsLikeF(tempF,rh,windMph){return tempF>=80?heatIndexF(tempF,rh):windChillF(tempF,windMph);}
