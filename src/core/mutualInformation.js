// PicoSpace Gallery core utility — pure, unit-tested.
// Mutual information I(X;Y)=H(X)+H(Y)-H(X,Y); conditional entropy H(Y|X)=H(X,Y)-H(X).
export const mutualInformation=(hx,hy,hxy)=>hx+hy-hxy;
export const conditionalEntropy=(hxy,hx)=>hxy-hx;
