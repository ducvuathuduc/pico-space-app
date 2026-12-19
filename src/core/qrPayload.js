// Parse picospace://exhibit/<id> QR payloads from physical plaques.
export function parseQrPayload(raw) {
  const m = /^picospace:\/\/exhibit\/([a-z0-9][a-z0-9-]*)$/i.exec(String(raw).trim());
  return m ? { exhibitId: m[1].toLowerCase() } : null;
}
export function qrPayload(exhibitId) { return `picospace://exhibit/${exhibitId}`; }
