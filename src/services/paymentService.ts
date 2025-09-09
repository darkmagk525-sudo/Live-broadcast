// Types imported but not used removed to satisfy eslint no-unused-vars
import SHA256 from 'crypto-js/sha256';

export interface PaymentRequest {
  userId: string;
  planId: string;
  amount: number;
  currency: string;
  paymentMethod: 'paymob' | 'fawry' | 'manual' | 'vodafone';
  phone?: string; // for Vodafone Cash
}

export interface PaymentResponse {
  success: boolean;
  paymentUrl?: string;
  transactionId?: string;
  error?: string;
}

export class PaymentService {
  // PayMob Integration
  static async createPayMobPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      const apiKey = process.env.REACT_APP_PAYMOB_API_KEY;
      const integrationId = process.env.REACT_APP_PAYMOB_INTEGRATION_ID;

      if (!apiKey || !integrationId) {
        // Demo flow: simulate success
        const txn = `DEMO_PAYMOB_${Date.now()}_${request.userId}`;
        const paymentUrl = `${window.location.origin}/payment/success?txn=${encodeURIComponent(txn)}&planId=${encodeURIComponent(request.planId)}&method=paymob`;
        return { success: true, paymentUrl, transactionId: txn };
      }

      // Step 1: Authentication Request
      const authResponse = await fetch('https://accept.paymob.com/api/auth/tokens', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          api_key: apiKey
        })
      });

      const authData = await authResponse.json();
      
      if (!authData.token) {
        return {
          success: false,
          error: 'Failed to authenticate with PayMob'
        };
      }

      // Step 2: Order Registration
      const orderResponse = await fetch('https://accept.paymob.com/api/ecommerce/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          auth_token: authData.token,
          delivery_needed: false,
          amount_cents: request.amount * 100, // Convert to cents
          currency: request.currency,
          merchant_order_id: `subscription_${request.userId}_${Date.now()}`,
          items: [{
            name: `Subscription Plan ${request.planId}`,
            amount_cents: request.amount * 100,
            description: 'Live streaming subscription',
            quantity: 1
          }]
        })
      });

      const orderData = await orderResponse.json();

      if (!orderData.id) {
        return {
          success: false,
          error: 'Failed to create order'
        };
      }

      // Step 3: Payment Key Request
      const paymentKeyResponse = await fetch('https://accept.paymob.com/api/acceptance/payment_keys', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          auth_token: authData.token,
          amount_cents: request.amount * 100,
          expiration: 3600,
          order_id: orderData.id,
          billing_data: {
            apartment: 'NA',
            email: 'user@example.com',
            floor: 'NA',
            first_name: 'User',
            street: 'NA',
            building: 'NA',
            phone_number: '+201234567890',
            shipping_method: 'PKG',
            postal_code: 'NA',
            city: 'Cairo',
            country: 'EG',
            last_name: 'Name',
            state: 'Cairo'
          },
          currency: request.currency,
          integration_id: parseInt(integrationId)
        })
      });

      const paymentKeyData = await paymentKeyResponse.json();

      if (!paymentKeyData.token) {
        return {
          success: false,
          error: 'Failed to create payment key'
        };
      }

      // Return payment URL
      const paymentUrl = `https://accept.paymob.com/api/acceptance/iframes/${integrationId}?payment_token=${paymentKeyData.token}`;

      return {
        success: true,
        paymentUrl,
        transactionId: orderData.id.toString()
      };

    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Payment processing failed'
      };
    }
  }

  // FawryPay Integration
  static async createFawryPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      const merchantCode = process.env.REACT_APP_FAWRY_MERCHANT_CODE;
      const securityKey = process.env.REACT_APP_FAWRY_SECURITY_KEY;

      if (!merchantCode || !securityKey) {
        // Demo flow: simulate success
        const txn = `DEMO_FAWRY_${Date.now()}_${request.userId}`;
        const ref = `${Math.floor(10000000 + Math.random() * 89999999)}`; // 8-digit reference
        const paymentUrl = `${window.location.origin}/payment/fawry?ref=${encodeURIComponent(ref)}&planId=${encodeURIComponent(request.planId)}&amount=${encodeURIComponent(String(request.amount))}`;
        return { success: true, paymentUrl, transactionId: txn };
      }

      const transactionId = `TXN_${Date.now()}_${request.userId}`;
      
      // Create Fawry payment request
      const fawryRequest: any = {
        merchantCode,
        merchantRefNum: transactionId,
        customerMobile: '+201234567890',
        customerEmail: 'user@example.com',
        customerName: 'User Name',
        amount: request.amount,
        currencyCode: request.currency,
        language: 'ar',
        chargeItems: [{
          itemId: request.planId,
          description: `Subscription Plan ${request.planId}`,
          price: request.amount,
          quantity: 1
        }],
        paymentMethod: 'PAYATFAWRY',
        returnUrl: `${window.location.origin}/payment/success`,
        authCaptureModePayment: false
      };

      // Generate signature
      const signature = this.generateFawrySignature(fawryRequest, securityKey);
      fawryRequest['signature'] = signature;

      const response = await fetch('https://atfawry.fawrystaging.com/ECommerceWeb/Fawry/payments/charge', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(fawryRequest)
      });

      const data = await response.json();

      if (data.statusCode === 200 && data.referenceNumber) {
        return {
          success: true,
          paymentUrl: data.paymentUrl,
          transactionId: data.referenceNumber
        };
      } else {
        return {
          success: false,
          error: data.statusDescription || 'Payment processing failed'
        };
      }

    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Payment processing failed'
      };
    }
  }

  // Vodafone Cash via backend (Paymob)
  static async createVodafoneCashPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      const resp = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:4000'}/api/paymob/vodafone`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: request.userId,
          planId: request.planId,
          amount: request.amount,
          currency: request.currency,
          phone: request.phone,
        }),
      });
      const data = await resp.json();
      if (data.success) {
        return { success: true, transactionId: data.transactionId };
      }
      return { success: false, error: data.error || 'Vodafone payment failed' };
    } catch (error: any) {
      return { success: false, error: error.message || 'Vodafone payment failed' };
    }
  }

  // Manual Payment (for testing or manual processing)
  static async createManualPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      // Simulate manual payment processing
      const transactionId = `MANUAL_${Date.now()}_${request.userId}`;
      
      // In a real application, this would:
      // 1. Create a payment record in the database
      // 2. Send notification to admin
      // 3. Wait for manual verification
      
      return {
        success: true,
        transactionId,
        paymentUrl: `${window.location.origin}/payment/manual?txn=${transactionId}`
      };

    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Manual payment processing failed'
      };
    }
  }

  // Main payment creation method
  static async createPayment(request: PaymentRequest): Promise<PaymentResponse> {
    switch (request.paymentMethod) {
      case 'paymob':
        return this.createPayMobPayment(request);
      case 'vodafone':
        return this.createVodafoneCashPayment(request);
      case 'fawry':
        return this.createFawryPayment(request);
      case 'manual':
        return this.createManualPayment(request);
      default:
        return {
          success: false,
          error: 'Unsupported payment method'
        };
    }
  }

  // Verify payment status
  static async verifyPayment(transactionId: string, paymentMethod: string): Promise<boolean> {
    try {
      // This would typically check with the payment gateway
      // For now, we'll simulate a successful verification
      return Promise.resolve(true);
    } catch (error) {
      return false;
    }
  }

  // Generate Fawry signature
  private static generateFawrySignature(request: any, securityKey: string): string {
    const signatureString = `${request.merchantCode}${request.merchantRefNum}${request.customerMobile}${request.customerEmail}${request.amount}${securityKey}`;
    return SHA256(signatureString).toString();
  }

  // Get available payment methods
  static getAvailablePaymentMethods(): Array<{id: string, name: string, description: string}> {
    return [
      {
        id: 'paymob',
        name: 'PayMob',
        description: 'دفع آمن عبر البطاقات الائتمانية'
      },
      {
        id: 'fawry',
        name: 'Fawry',
        description: 'دفع في فروع فوري'
      },
      {
        id: 'manual',
        name: 'دفع يدوي',
        description: 'تحويل بنكي أو دفع نقدي'
      }
    ];
  }
}
