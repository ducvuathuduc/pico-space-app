// PicoSpace Gallery core utility — pure, unit-tested.
// Cuckoo filter load factor items/(buckets*bucketSize); bits per item approx.
export const cuckooLoadFactor=(items,buckets,bucketSize)=>items/(buckets*bucketSize);
export const cuckooBitsPerItem=(fingerprintBits,load)=>fingerprintBits/load;
