// Validate and normalise a webhook payload before it enters an automation workflow.
function validateWebhook(payload = {}) {
  const errors = [];
  const clean = {};
  const name = String(payload.name || '').trim();
  const email = String(payload.email || '').trim().toLowerCase();
  const phone = String(payload.phone || '').replace(/[^+\d]/g, '');
  if (!name) errors.push('name is required');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('valid email is required');
  if (phone && phone.replace(/\D/g, '').length < 7) errors.push('phone looks too short');
  if (errors.length) return { ok: false, errors };
  clean.name = name; clean.email = email; clean.phone = phone || null;
  clean.source = String(payload.source || 'website').trim().toLowerCase();
  clean.message = String(payload.message || '').trim().slice(0, 1000);
  clean.receivedAt = new Date().toISOString();
  return { ok: true, data: clean };
}
module.exports = { validateWebhook };
