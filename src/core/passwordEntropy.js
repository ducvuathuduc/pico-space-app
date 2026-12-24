// PicoSpace Gallery core utility — pure, unit-tested.
// Password entropy estimate for the account-creation strength meter.
export function passwordPoolSize(pw){let pool=0;
if(/[a-z]/.test(pw))pool+=26;if(/[A-Z]/.test(pw))pool+=26;
if(/[0-9]/.test(pw))pool+=10;if(/[^A-Za-z0-9]/.test(pw))pool+=33;return pool;}
export function passwordEntropyBits(pw){const pool=passwordPoolSize(pw);
return pool===0?0:pw.length*Math.log2(pool);}
export function passwordStrength(pw){const bits=passwordEntropyBits(pw);
return bits<28?'very weak':bits<36?'weak':bits<60?'fair':bits<128?'strong':'very strong';}
export function crackTimeSeconds(pw,guessesPerSecond=1e10){return 2**passwordEntropyBits(pw)/2/guessesPerSecond;}
