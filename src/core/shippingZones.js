// PicoSpace Gallery core utility — pure, unit-tested.
export function shippingZone(cc){if(cc==='VN')return 'domestic';if(['TH','SG','MY','ID','PH'].includes(cc))return 'asean';return 'world';}
