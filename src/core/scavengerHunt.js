// PicoSpace Gallery core utility — pure, unit-tested.

// Scavenger hunt over exhibit ids: collect targets in any order, report
// progress/remaining, and serialise so a hunt survives a session restart.
export function createScavengerHunt(targetIds) {
  const targets = [...new Set(targetIds)];
  if (!targets.length) throw new RangeError('hunt needs at least one target');
  const found = new Set();
  return {
    collect(id) {
      if (!targets.includes(id)) return {accepted:false, reason:'unknown', complete:this.complete()};
      if (found.has(id)) return {accepted:false, reason:'already-found', complete:this.complete()};
      found.add(id);
      return {accepted:true, found:found.size, total:targets.length, complete:this.complete()};
    },
    complete() { return found.size === targets.length; },
    progress() { return found.size / targets.length; },
    remaining() { return targets.filter(id => !found.has(id)); },
    serialize() { return [...found]; },
    restore(ids) { for (const id of ids) if (targets.includes(id)) found.add(id); },
    reset() { found.clear(); },
  };
}
