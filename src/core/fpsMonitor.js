// FPS monitor (pure logic): rolling frame-time window feeding the quality
// governor; jank = frames over 2x the target frame budget.
export function createFpsMonitor({windowSize=60,targetFps=72}={}){
  const frames=[];
  return {push(frameMs){if(Number.isFinite(frameMs)&&frameMs>0){
      frames.push(frameMs); if(frames.length>windowSize)frames.shift();}},
    get sampleCount(){return frames.length;},
    averageFps(){if(!frames.length)return 0;
      return 1000/(frames.reduce((a,b)=>a+b,0)/frames.length);},
    worstFrameMs(){return frames.length?Math.max(...frames):0;},
    jankCount(){const budget=2000/targetFps;
      return frames.filter(f=>f>budget).length;},
    isSmooth(){return frames.length>=10&&this.averageFps()>=targetFps*.9&&this.jankCount()<=2;},
    reset(){frames.length=0;}};}
