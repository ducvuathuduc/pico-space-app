// PicoSpace Gallery core utility — pure, unit-tested.
// Inverse-square illuminance and lumens needed for a target lux.
export function illuminanceLux(candela,distanceM){return distanceM<=0?Infinity:candela/(distanceM*distanceM);}
export function lumensForLux(lux,areaM2,utilisation=0.6,maintenance=0.8){return lux*areaM2/(utilisation*maintenance);}
export function fixturesNeeded(lux,areaM2,lumensPerFixture,utilisation=0.6,maintenance=0.8){return Math.ceil(lumensForLux(lux,areaM2,utilisation,maintenance)/lumensPerFixture);}
