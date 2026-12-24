// PicoSpace Gallery core utility — pure, unit-tested.
// Fibonacci numbers for golden-ratio exhibit spacing.
export function fibonacci(n){if(n<0)throw new RangeError('negative');let a=0,b=1;
for(let i=0;i<n;i++)[a,b]=[b,a+b];return a;}
export function fibonacciSequence(count){const out=[];for(let i=0;i<count;i++)out.push(fibonacci(i));return out;}
export function isFibonacci(n){const isSquare=x=>Number.isInteger(Math.sqrt(x));
return n>=0&&(isSquare(5*n*n+4)||isSquare(5*n*n-4));}
export function goldenRatioApprox(n){return fibonacci(n+1)/fibonacci(n);}
