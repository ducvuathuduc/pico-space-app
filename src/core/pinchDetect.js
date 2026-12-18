// Hand-tracking pinch: thumb-index distance with separate on/off thresholds.
export function createPinchDetector({onBelow=0.02,offAbove=0.035}={}){
  if(!(offAbove>onBelow))throw new RangeError('offAbove must exceed onBelow');
  let pinching=false;
  return {
    update(distance){
      if(!pinching&&distance<onBelow){pinching=true;return 'pinch-start';}
      if(pinching&&distance>offAbove){pinching=false;return 'pinch-end';}
      return null;
    },
    get pinching(){return pinching;},
  };
}
