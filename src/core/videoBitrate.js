// PicoSpace Gallery core utility — pure, unit-tested.
// Video bitrate and file size.
export const fileSizeMB=(mbps,seconds)=>mbps*seconds/8;
export const bitrateMbps=(sizeMB,seconds)=>sizeMB*8/seconds;
