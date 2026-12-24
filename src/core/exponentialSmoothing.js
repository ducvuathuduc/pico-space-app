// PicoSpace Gallery core utility — pure, unit-tested.
// Simple + Holt exponential smoothing for visitor-count forecasts.
export function simpleExponentialSmoothing(values,alpha){if(alpha<=0||alpha>1)throw new RangeError('alpha');
const out=[];let level=values[0];for(const v of values){level=out.length===0?v:alpha*v+(1-alpha)*level;out.push(level);}return out;}
export function holtForecast(values,alpha,beta,steps){let level=values[0],trend=values[1]-values[0];
for(let i=1;i<values.length;i++){const prev=level;level=alpha*values[i]+(1-alpha)*(level+trend);
trend=beta*(level-prev)+(1-beta)*trend;}
const out=[];for(let h=1;h<=steps;h++)out.push(level+h*trend);return out;}
