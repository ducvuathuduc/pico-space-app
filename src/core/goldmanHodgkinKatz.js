// PicoSpace Gallery core utility — pure, unit-tested.
// GHK voltage from K/Na/Cl permeabilities and inside/outside concentrations (mV at given T).
export const ghkVoltageMv=(pk,pna,pcl,ki,ko,nai,nao,cli,clo,t=310.15)=>(8.314462618*t/96485.33212)*1000*Math.log((pk*ko+pna*nao+pcl*cli)/(pk*ki+pna*nai+pcl*clo));
