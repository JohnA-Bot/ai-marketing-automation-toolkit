// Score an inbound lead 0-100 from signals a form, ad platform or CRM can supply.
function scoreLead(lead = {}) {
  let score = 0;
  const reasons = [];
  if (lead.email) { score += 15; reasons.push('email provided'); }
  if (lead.phone) { score += 20; reasons.push('phone provided'); }
  if (lead.budget && lead.budget >= 500) { score += 20; reasons.push('budget declared'); }
  if (lead.timeline === 'immediately') { score += 20; reasons.push('ready now'); }
  else if (lead.timeline === 'this-month') { score += 10; reasons.push('ready this month'); }
  if (lead.source === 'referral') { score += 15; reasons.push('referral'); }
  else if (lead.source === 'paid-ad') { score += 10; reasons.push('paid ad click'); }
  if (lead.returningVisitor) { score += 10; reasons.push('returning visitor'); }
  score = Math.min(score, 100);
  const tier = score >= 70 ? 'hot' : score >= 40 ? 'warm' : 'nurture';
  return { score, tier, reasons };
}
module.exports = { scoreLead };
