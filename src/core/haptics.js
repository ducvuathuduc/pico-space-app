// Haptics (pure logic): controller pulse patterns as data; the XR layer
// plays them via gamepad.hapticActuators when present, no-op otherwise.
export function pulsePattern(kind){
  const patterns={hover:[{durationMs:15,intensity:.25}],
    select:[{durationMs:30,intensity:.6},{durationMs:20,intensity:0},{durationMs:30,intensity:.8}],
    error:[{durationMs:60,intensity:.9},{durationMs:40,intensity:0},{durationMs:60,intensity:.9}],
    success:[{durationMs:25,intensity:.5},{durationMs:25,intensity:.75}]};
  if(!(kind in patterns)) throw new Error(`unknown haptic pattern: ${kind}`);
  return patterns[kind].map(p=>({...p}));}
export function proximityIntensity(distance,near=.8,far=3){
  if(!Number.isFinite(distance)||distance>=far) return 0;
  if(distance<=near) return 1;
  return 1-(distance-near)/(far-near);}
export function patternDuration(pattern){return pattern.reduce((n,p)=>n+p.durationMs,0);}
