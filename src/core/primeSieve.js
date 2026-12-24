// PicoSpace Gallery core utility — pure, unit-tested.
// Sieve of Eratosthenes; used to pick prime hash-table capacities.
export function primesUpTo(n){if(n<2)return [];const sieve=new Array(n+1).fill(true);sieve[0]=sieve[1]=false;
for(let i=2;i*i<=n;i++)if(sieve[i])for(let j=i*i;j<=n;j+=i)sieve[j]=false;
const out=[];for(let i=2;i<=n;i++)if(sieve[i])out.push(i);return out;}
export function isPrime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
export function nextPrime(n){let c=Math.max(2,Math.ceil(n));while(!isPrime(c))c++;return c;}
