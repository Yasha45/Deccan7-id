// One destination for every call-to-action button (Book Free Trial, Enrol Now, Chat on WhatsApp ...).
// Set it in content/site.json -> "cta":
//   "url"            full link you want (e.g. your WhatsApp redirect page). Wins if set.
//   "whatsappNumber" digits with country code, e.g. "919876543210" -> https://wa.me/<number>?text=<message>
//   "message"        pre-filled WhatsApp message (used with whatsappNumber)
export function resolveCta(site) {
  const c = site.cta || {};
  if (c.url) return c.url;
  const digits = String(c.whatsappNumber || '').replace(/\D/g, '');
  if (digits) return `https://wa.me/${digits}` + (c.message ? `?text=${encodeURIComponent(c.message)}` : '');
  return '#'; // not configured yet: seo-check reports this as a launch blocker
}
