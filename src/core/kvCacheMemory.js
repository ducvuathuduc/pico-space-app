// PicoSpace Gallery core utility — pure, unit-tested.
// KV cache bytes = 2*layers*heads*headDim*seq*batch*bytesPerElem (K and V).
export const kvCacheBytes=(layers,heads,headDim,seq,batch,bytes=2)=>2*layers*heads*headDim*seq*batch*bytes;
export const kvCacheGiB=(layers,heads,headDim,seq,batch,bytes=2)=>kvCacheBytes(layers,heads,headDim,seq,batch,bytes)/2**30;
