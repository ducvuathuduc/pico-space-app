// Bounded telemetry batcher: flush by size or age, drop-oldest when full.
export function createTelemetryBatch({ maxSize = 20, maxAgeMs = 5000, capacity = 200 } = {}) {
  let queue = [], firstAt = null, dropped = 0;
  return {
    push(event, now) {
      if (queue.length >= capacity) { queue.shift(); dropped++; }
      if (!queue.length) firstAt = now;
      queue.push(event);
      return queue.length >= maxSize ? this.flush() : null;
    },
    poll(now) { return queue.length && now - firstAt >= maxAgeMs ? this.flush() : null; },
    flush() { const out = queue; queue = []; firstAt = null; return out; },
    get size() { return queue.length; }, get dropped() { return dropped; },
  };
}
