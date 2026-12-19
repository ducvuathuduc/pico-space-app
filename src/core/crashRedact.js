// Scrub emails, phone numbers and tokens before a crash report is shared.
export function redact(text) {
  return String(text)
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email]')
    .replace(/\b(?:\+?84|0)\d{9}\b/g, '[phone]')
    .replace(/\b[A-Za-z0-9_-]{24,}\b/g, '[token]');
}
