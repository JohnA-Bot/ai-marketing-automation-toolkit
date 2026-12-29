// Build a timed follow-up plan for a new enquiry that has not booked yet.
function followupPlan(lead = {}) {
  const firstName = String(lead.name || 'there').split(' ')[0];
  return [
    { delayMinutes: 5, channel: 'sms', text: `Hi ${firstName}, thanks for your enquiry. I can help you book a quick call here.` },
    { delayMinutes: 60, channel: 'email', text: `Hi ${firstName}, following up on your enquiry with the next steps.` },
    { delayMinutes: 1440, channel: 'email', text: `Hi ${firstName}, still happy to help. Would tomorrow work for a short call?` },
    { delayMinutes: 4320, channel: 'sms', text: `Hi ${firstName}, last check from me. Reply YES and I will send booking times.` },
  ];
}
module.exports = { followupPlan };
