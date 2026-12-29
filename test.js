const assert = require('assert');
const { scoreLead } = require('./lead-scoring');
const { validateWebhook } = require('./webhook-validator');
const { followupPlan } = require('./followup-sequence');

const hot = scoreLead({ email: 'a@b.com', phone: '+2348000000000', budget: 1000, timeline: 'immediately', source: 'referral' });
assert.strictEqual(hot.tier, 'hot');
assert.ok(hot.score >= 70);

const bad = validateWebhook({ name: '', email: 'not-an-email' });
assert.strictEqual(bad.ok, false);

const good = validateWebhook({ name: ' Ada Lovelace ', email: 'ADA@Example.com', phone: '+234 800 000 0000', source: 'Paid-Ad' });
assert.strictEqual(good.ok, true);
assert.strictEqual(good.data.email, 'ada@example.com');

const plan = followupPlan({ name: 'Ada Lovelace' });
assert.strictEqual(plan.length, 4);
assert.ok(plan[0].text.includes('Ada'));

console.log('All checks passed:', { hot, planSteps: plan.length });
