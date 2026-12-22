// PicoSpace Gallery core utility — pure, unit-tested.
// Fixed-capacity ring buffer: recent frame times / input samples with
// O(1) push and no allocation churn.
export function createRingBuffer(capacity) {
  if (capacity < 1) throw new Error('capacity must be >= 1');
  const buf = new Array(capacity);
  let head = 0, size = 0;
  return {
    push(value) { buf[head] = value; head = (head + 1) % capacity; size = Math.min(size + 1, capacity); },
    toArray() {
      const start = (head - size + capacity) % capacity;
      return Array.from({ length: size }, (_, i) => buf[(start + i) % capacity]);
    },
    latest: () => (size ? buf[(head - 1 + capacity) % capacity] : undefined),
    get size() { return size; },
    get isFull() { return size === capacity; },
    clear() { head = 0; size = 0; },
  };
}
