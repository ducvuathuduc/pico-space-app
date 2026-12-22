// PicoSpace Gallery core utility — pure, unit-tested.
// Gift-shop stock holds with TTL: reserving an item while checking out
// must not oversell, and abandoned holds expire back to stock.
export function createInventoryHold(stock) {
  let onHand = stock;
  const holds = new Map();
  const purge = (now) => {
    for (const [id, hold] of holds) if (hold.expiresAt <= now) holds.delete(id);
  };
  const heldQty = () => [...holds.values()].reduce((sum, h) => sum + h.qty, 0);
  return {
    available(now) { purge(now); return onHand - heldQty(); },
    reserve(id, qty, now, ttlMs) {
      purge(now);
      if (qty <= 0 || holds.has(id) || qty > onHand - heldQty()) return false;
      holds.set(id, { qty, expiresAt: now + ttlMs });
      return true;
    },
    release(id) { return holds.delete(id); },
    commit(id, now) {
      purge(now);
      const hold = holds.get(id);
      if (!hold) return false;
      onHand -= hold.qty;
      holds.delete(id);
      return true;
    },
    get onHand() { return onHand; },
  };
}
