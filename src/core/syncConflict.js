// Resolve offline edits: newer timestamp wins, ties keep the local copy.
export function resolveConflict(local, remote) {
  if (!local) return remote; if (!remote) return local;
  return remote.updatedAt > local.updatedAt ? remote : local;
}
export function mergeRecords(locals, remotes) {
  const byId = new Map(locals.map(r => [r.id, r]));
  for (const r of remotes) byId.set(r.id, resolveConflict(byId.get(r.id), r));
  return [...byId.values()];
}
