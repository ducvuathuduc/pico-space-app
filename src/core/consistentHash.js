// PicoSpace Gallery core utility — pure, unit-tested.
// Consistent hashing ring for sharding the asset cache across nodes.
function hash(str){let h=0x811c9dc5;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,0x01000193);}return h>>>0;}
export class ConsistentHash{constructor(nodes=[],virtualNodes=100){this.virtualNodes=virtualNodes;this.ring=[];
for(const n of nodes)this.addNode(n);}
addNode(node){for(let i=0;i<this.virtualNodes;i++)this.ring.push({hash:hash(node+'#'+i),node});
this.ring.sort((a,b)=>a.hash-b.hash);return this;}
removeNode(node){this.ring=this.ring.filter(e=>e.node!==node);return this;}
getNode(key){if(!this.ring.length)return null;const h=hash(String(key));
for(const e of this.ring)if(e.hash>=h)return e.node;return this.ring[0].node;}}
