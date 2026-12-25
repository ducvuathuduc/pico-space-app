// PicoSpace Gallery core utility — pure, unit-tested.
// Western zodiac sign from date.
const SIGNS=[['Capricorn',19],['Aquarius',18],['Pisces',20],['Aries',19],['Taurus',20],['Gemini',20],['Cancer',22],['Leo',22],['Virgo',22],['Libra',22],['Scorpio',21],['Sagittarius',21]];
export function zodiac(month,day){const [sign,cutoff]=SIGNS[month-1];return day<=cutoff?sign:SIGNS[month%12][0];}
