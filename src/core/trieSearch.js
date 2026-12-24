// PicoSpace Gallery core utility — pure, unit-tested.
// Trie for catalogue autocomplete / prefix search.
export class Trie{constructor(){this.root={children:new Map(),end:false};this.size=0;}
insert(word){let node=this.root;for(const ch of word){if(!node.children.has(ch))node.children.set(ch,{children:new Map(),end:false});node=node.children.get(ch);}
if(!node.end){node.end=true;this.size++;}return this;}
has(word){const node=this.#find(word);return !!node&&node.end;}
#find(prefix){let node=this.root;for(const ch of prefix){node=node.children.get(ch);if(!node)return null;}return node;}
withPrefix(prefix,limit=10){const start=this.#find(prefix);if(!start)return [];
const out=[];const walk=(node,path)=>{if(out.length>=limit)return;
if(node.end)out.push(path);for(const [ch,child] of node.children)walk(child,path+ch);};
walk(start,prefix);return out;}}
