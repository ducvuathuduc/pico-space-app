// PicoSpace Gallery core utility — pure, unit-tested.
// Single-query scaled dot-product attention: softmax(Q K^T / sqrt(d)) V.
export const scaledDotScore=(query,key)=>
  query.reduce((sum,q,i)=>sum+q*key[i],0)/Math.sqrt(query.length);
export const attentionWeights=(query,keys)=>{
  const scores=keys.map((key)=>scaledDotScore(query,key));
  const max=Math.max(...scores);
  const exps=scores.map((s)=>Math.exp(s-max));
  const total=exps.reduce((a,b)=>a+b,0);
  return exps.map((e)=>e/total);
};
export const attentionOutput=(query,keys,values)=>{
  const weights=attentionWeights(query,keys);
  return values[0].map((_,j)=>weights.reduce((sum,w,i)=>sum+w*values[i][j],0));
};
