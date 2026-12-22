// PicoSpace Gallery core utility — pure, unit-tested.
// Kahn topological sort (alphabetical tie-break) over a dependency map
// {task: [prerequisites]}; cycles are reported, not silently dropped.
export function topologicalSort(deps) {
  const nodes = new Set(Object.keys(deps));
  for (const list of Object.values(deps)) list.forEach((d) => nodes.add(d));
  const indegree = new Map([...nodes].map((n) => [n, 0]));
  const dependents = new Map([...nodes].map((n) => [n, []]));
  for (const [task, prereqs] of Object.entries(deps))
    for (const p of prereqs) { indegree.set(task, indegree.get(task) + 1); dependents.get(p).push(task); }
  const ready = [...nodes].filter((n) => indegree.get(n) === 0).sort();
  const order = [];
  while (ready.length) {
    const node = ready.shift();
    order.push(node);
    for (const dep of dependents.get(node))
      if (indegree.set(dep, indegree.get(dep) - 1).get(dep) === 0) {
        ready.push(dep); ready.sort();
      }
  }
  const cycle = [...nodes].filter((n) => !order.includes(n)).sort();
  return { order, cycle };
}
