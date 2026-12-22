// PicoSpace Gallery core utility — pure, unit-tested.
// Binary min-heap priority queue with FIFO tie-breaking: texture/mesh
// load scheduling by distance to the visitor.
export function createPriorityQueue() {
  const heap = [];
  let seq = 0;
  const before = (a, b) => a.priority < b.priority || (a.priority === b.priority && a.seq < b.seq);
  return {
    push(item, priority) {
      heap.push({ item, priority, seq: seq++ });
      let i = heap.length - 1;
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (!before(heap[i], heap[parent])) break;
        [heap[i], heap[parent]] = [heap[parent], heap[i]]; i = parent;
      }
    },
    pop() {
      if (!heap.length) return undefined;
      const top = heap[0], last = heap.pop();
      if (heap.length) {
        heap[0] = last;
        let i = 0;
        for (;;) {
          const l = 2 * i + 1, r = l + 1;
          let smallest = i;
          if (l < heap.length && before(heap[l], heap[smallest])) smallest = l;
          if (r < heap.length && before(heap[r], heap[smallest])) smallest = r;
          if (smallest === i) break;
          [heap[i], heap[smallest]] = [heap[smallest], heap[i]]; i = smallest;
        }
      }
      return top.item;
    },
    peek: () => (heap.length ? heap[0].item : undefined),
    get size() { return heap.length; },
  };
}
