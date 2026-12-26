// PicoSpace Gallery core utility — pure, unit-tested.
// Prime factorisation and primality check.
export const isPrime=(n)=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;};
export const primeFactors=(n)=>{const out=[];for(let p=2;p*p<=n;p++){while(n%p===0){out.push(p);n/=p;}}if(n>1)out.push(n);return out;};
export const distinctPrimeFactors=(n)=>[...new Set(primeFactors(n))];
