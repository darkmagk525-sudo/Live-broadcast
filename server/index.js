const express = require('express');
const fetch = require('node-fetch');
const crypto = require('crypto');
const cors = require('cors');
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const app = express();
app.use(cors());
app.use(express.json());

// Health
app.get('/api/health', (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// Paymob: Card payment
app.post('/api/paymob/card', async (req, res) => {
  try {
    const { userId, planId, amount, currency } = req.body;
    const apiKey = process.env.PAYMOB_API_KEY;
    const integrationId = process.env.PAYMOB_CARD_INTEGRATION_ID;
    if (!apiKey || !integrationId) {
      return res.status(400).json({ success: false, error: 'Missing Paymob config' });
    }
    // Auth
    const auth = await fetch('https://accept.paymob.com/api/auth/tokens', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ api_key: apiKey }) });
    const authData = await auth.json();
    if (!authData.token) return res.status(400).json({ success: false, error: 'Paymob auth failed' });
    // Order
    const order = await fetch('https://accept.paymob.com/api/ecommerce/orders', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ auth_token: authData.token, delivery_needed: false, amount_cents: amount * 100, currency, merchant_order_id: `sub_${userId}_${Date.now()}`, items: [] }) });
    const orderData = await order.json();
    if (!orderData.id) return res.status(400).json({ success: false, error: 'Order create failed' });
    // Payment key
    const paymentKey = await fetch('https://accept.paymob.com/api/acceptance/payment_keys', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ auth_token: authData.token, amount_cents: amount * 100, expiration: 3600, order_id: orderData.id, billing_data: { apartment:'NA', email:'user@example.com', floor:'NA', first_name:'User', street:'NA', building:'NA', phone_number:'+201000000000', shipping_method:'PKG', postal_code:'NA', city:'Cairo', country:'EG', last_name:'Name', state:'Cairo' }, currency, integration_id: parseInt(integrationId,10) }) });
    const keyData = await paymentKey.json();
    if (!keyData.token) return res.status(400).json({ success:false, error:'Payment key failed' });
    const iframeId = process.env.PAYMOB_IFRAME_ID;
    const paymentUrl = `https://accept.paymob.com/api/acceptance/iframes/${iframeId}?payment_token=${keyData.token}`;
    res.json({ success: true, paymentUrl, transactionId: String(orderData.id) });
  } catch (e) {
    res.status(500).json({ success:false, error: e.message });
  }
});

// Paymob: Vodafone Cash
app.post('/api/paymob/vodafone', async (req, res) => {
  try {
    const { userId, planId, amount, currency, phone } = req.body;
    const apiKey = process.env.PAYMOB_API_KEY;
    const integrationId = process.env.PAYMOB_VF_CASH_INTEGRATION_ID;
    if (!apiKey || !integrationId || !phone) {
      return res.status(400).json({ success: false, error: 'Missing Paymob VF config or phone' });
    }
    // Auth
    const auth = await fetch('https://accept.paymob.com/api/auth/tokens', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ api_key: apiKey }) });
    const authData = await auth.json();
    if (!authData.token) return res.status(400).json({ success: false, error: 'Paymob auth failed' });
    // Order
    const order = await fetch('https://accept.paymob.com/api/ecommerce/orders', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ auth_token: authData.token, delivery_needed: false, amount_cents: amount * 100, currency, merchant_order_id: `sub_${userId}_${Date.now()}`, items: [] }) });
    const orderData = await order.json();
    if (!orderData.id) return res.status(400).json({ success: false, error: 'Order create failed' });
    // Vodafone charge
    const charge = await fetch('https://accept.paymob.com/api/acceptance/payments/pay', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ source: { identifier: phone, subtype: 'WALLET' }, payment_token: (await (await fetch('https://accept.paymob.com/api/acceptance/payment_keys',{ method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ auth_token: authData.token, amount_cents: amount*100, expiration:3600, order_id: orderData.id, billing_data: { apartment:'NA', email:'user@example.com', floor:'NA', first_name:'User', street:'NA', building:'NA', phone_number: phone, shipping_method:'PKG', postal_code:'NA', city:'Cairo', country:'EG', last_name:'Name', state:'Cairo' }, currency, integration_id: parseInt(integrationId,10) }) })).json()).token }) });
    const chargeData = await charge.json();
    if (chargeData.success === true || chargeData.id) {
      return res.json({ success: true, transactionId: String(chargeData.id || orderData.id) });
    }
    return res.status(400).json({ success:false, error:'Vodafone charge failed', details: chargeData });
  } catch (e) {
    res.status(500).json({ success:false, error: e.message });
  }
});

// Fawry charge
app.post('/api/fawry/charge', async (req, res) => {
  try {
    const { userId, planId, amount, customerEmail, customerMobile } = req.body;
    const merchantCode = process.env.FAWRY_MERCHANT_CODE;
    const securityKey = process.env.FAWRY_SECURITY_KEY;
    if (!merchantCode || !securityKey) {
      return res.status(400).json({ success:false, error:'Missing Fawry config' });
    }
    const merchantRefNum = `TXN_${Date.now()}_${userId}`;
    const payload = {
      merchantCode,
      merchantRefNum,
      customerMobile: customerMobile || '+201000000000',
      customerEmail: customerEmail || 'user@example.com',
      customerName: 'User Name',
      amount,
      currencyCode: 'EGP',
      language: 'ar',
      chargeItems: [{ itemId: planId, description: `Subscription ${planId}`, price: amount, quantity: 1 }],
      paymentMethod: 'PAYATFAWRY',
      returnUrl: process.env.PUBLIC_RETURN_URL || 'http://localhost:3000/payment/success',
      authCaptureModePayment: false,
    };
    const signatureString = `${payload.merchantCode}${payload.merchantRefNum}${payload.customerMobile}${payload.customerEmail}${payload.amount}${securityKey}`;
    const signature = crypto.createHash('sha256').update(signatureString).digest('hex');
    const response = await fetch('https://atfawry.fawrystaging.com/ECommerceWeb/Fawry/payments/charge', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ ...payload, signature }) });
    const data = await response.json();
    if (data.statusCode === 200 && data.referenceNumber) {
      return res.json({ success: true, referenceNumber: data.referenceNumber, paymentUrl: data.paymentUrl, transactionId: data.referenceNumber });
    }
    res.status(400).json({ success:false, error: data.statusDescription || 'Fawry charge failed', details: data });
  } catch (e) {
    res.status(500).json({ success:false, error: e.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Payment server running on port ${PORT}`);
});


