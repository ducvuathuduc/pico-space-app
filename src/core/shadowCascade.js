// PicoSpace Gallery core utility — pure, unit-tested.
export function cascadeSplits(near,far,count=3){const out=[];for(let i=1;i<=count;i++)out.push(near*Math.pow(far/near,i/count));return out;}
