// PicoSpace Gallery core utility — pure, unit-tested.
// Full 1D convolution (length n+m-1).
export function convolve1d(signal,kernel){const out=new Array(signal.length+kernel.length-1).fill(0);
for(let i=0;i<signal.length;i++)for(let j=0;j<kernel.length;j++)out[i+j]+=signal[i]*kernel[j];return out;}
export function movingSum(signal,width){return convolve1d(signal,new Array(width).fill(1)).slice(width-1,signal.length);}
