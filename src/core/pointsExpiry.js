// PicoSpace Gallery core utility — pure, unit-tested.
// Loyalty points in expiring lots, redeemed earliest-expiry-first so
// members never lose points that could have been spent.
export function createPointsWallet() {
  let lots = [];
  const purge = (now) => { lots = lots.filter((lot) => lot.expiresAt > now && lot.points > 0); };
  return {
    add(points, expiresAt) { if (points > 0) lots.push({ points, expiresAt }); },
    balance(now) { purge(now); return lots.reduce((sum, lot) => sum + lot.points, 0); },
    redeem(amount, now) {
      purge(now);
      if (amount <= 0 || amount > lots.reduce((s, l) => s + l.points, 0))
        return { ok: false, redeemed: 0 };
      let remaining = amount;
      for (const lot of [...lots].sort((a, b) => a.expiresAt - b.expiresAt)) {
        const take = Math.min(lot.points, remaining);
        lot.points -= take; remaining -= take;
        if (!remaining) break;
      }
      purge(now);
      return { ok: true, redeemed: amount };
    },
  };
}
