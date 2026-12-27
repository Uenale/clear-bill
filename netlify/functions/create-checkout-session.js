const Stripe = require('stripe');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Missing STRIPE_SECRET_KEY' }) };
  }

  const stripe = new Stripe(secretKey);
  const priceCents = Number(process.env.DISPUTE_PRICE_CENTS) || 900; // default $9.00
  const origin = process.env.APP_URL || event.headers.origin || 'http://localhost:8888';

  let metadata = {};
  try {
    const body = JSON.parse(event.body || '{}');
    if (body.accountNo) metadata.accountNo = String(body.accountNo).slice(0, 80);
    if (body.hospital) metadata.hospital = String(body.hospital).slice(0, 80);
  } catch (e) {}

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      automatic_payment_methods: { enabled: true },
      line_items: [
        {
          price_data: {
            currency: 'usd',
            unit_amount: priceCents,
            product_data: {
              name: 'ClearBill Dispute Kit',
              description: 'Ready-to-send hospital bill dispute email & phone script with 2026 benchmarks.'
            }
          },
          quantity: 1
        }
      ],
      metadata,
      success_url: `${origin}/?paid=1&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?canceled=1`
    });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: session.url })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: err.message || 'Stripe error' })
    };
  }
};
