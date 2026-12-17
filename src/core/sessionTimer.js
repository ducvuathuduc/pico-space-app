// Session timer (pure logic, injected clock): active time excludes pauses.
export function createSessionTimer(now=()=>Date.now()){
  let startedAt=null,accumulated=0;
  return {start(){if(startedAt===null)startedAt=now();},
    pause(){if(startedAt!==null){accumulated+=Math.max(now()-startedAt,0);startedAt=null;}},
    resume(){this.start();},
    reset(){startedAt=null;accumulated=0;},
    get running(){return startedAt!==null;},
    elapsedMs(){return accumulated+(startedAt===null?0:Math.max(now()-startedAt,0));}};}
export function formatDuration(ms){
  const s=Math.floor(Math.max(0,ms)/1000);
  const m=Math.floor(s/60); return `${String(m).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;}
