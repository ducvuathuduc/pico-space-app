// PicoSpace Gallery core utility — pure, unit-tested.
// Disjoint-set union with path compression: grouping exhibits linked by
// shared themes, connected room regions.
export function createUnionFind() {
  const parent = new Map(), size = new Map();
  const ensure = (x) => { if (!parent.has(x)) { parent.set(x, x); size.set(x, 1); } };
  function find(x) {
    ensure(x);
    let root = x;
    while (parent.get(root) !== root) root = parent.get(root);
    while (parent.get(x) !== root) { const next = parent.get(x); parent.set(x, root); x = next; }
    return root;
  }
  return {
    find,
    union(a, b) {
      let ra = find(a), rb = find(b);
      if (ra === rb) return false;
      if (size.get(ra) < size.get(rb)) [ra, rb] = [rb, ra];
      parent.set(rb, ra); size.set(ra, size.get(ra) + size.get(rb));
      return true;
    },
    connected: (a, b) => find(a) === find(b),
    groups() {
      const out = new Map();
      for (const x of parent.keys()) {
        const root = find(x);
        if (!out.has(root)) out.set(root, []);
        out.get(root).push(x);
      }
      return [...out.values()];
    },
  };
}
