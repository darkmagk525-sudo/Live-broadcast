import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { PaymentService } from '../../services/paymentService';
import { SubscriptionService } from '../../services/subscriptionService';
import { SubscriptionPlan } from '../../types';
import { CreditCard, Smartphone, Banknote, Loader, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const PaymentPage: React.FC = () => {
  const { planId } = useParams<{ planId: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [plan, setPlan] = useState<SubscriptionPlan | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [walletPhone, setWalletPhone] = useState('');

  // Mock plan data - في التطبيق الحقيقي سيتم جلبها من قاعدة البيانات
  useEffect(() => {
    const mockPlans: SubscriptionPlan[] = [
      {
        id: '1',
        name: 'الخطة الشهرية',
        price: 50,
        duration: 30,
        features: [
          'مشاهدة البث المباشر',
          'جودة عالية HD',
          'دعم فني 24/7',
          'إمكانية الوصول من جميع الأجهزة'
        ],
        isPopular: true
      },
      {
        id: '2',
        name: 'الخطة الربع سنوية',
        price: 120,
        duration: 90,
        features: [
          'مشاهدة البث المباشر',
          'جودة عالية HD',
          'دعم فني 24/7',
          'إمكانية الوصول من جميع الأجهزة',
          'خصم 20% على السعر الشهري',
          'أولوية في الدعم الفني'
        ]
      },
      {
        id: '3',
        name: 'الخطة السنوية',
        price: 400,
        duration: 365,
        features: [
          'مشاهدة البث المباشر',
          'جودة عالية HD',
          'دعم فني 24/7',
          'إمكانية الوصول من جميع الأجهزة',
          'خصم 33% على السعر الشهري',
          'أولوية في الدعم الفني',
          'ميزات حصرية',
          'إشعارات مسبقة للبثوث الجديدة'
        ]
      }
    ];

    const selectedPlan = mockPlans.find(p => p.id === planId);
    if (selectedPlan) {
      setPlan(selectedPlan);
    } else {
      toast.error('الخطة المحددة غير موجودة');
      navigate('/pricing');
    }
  }, [planId, navigate]);

  const paymentMethods = PaymentService.getAvailablePaymentMethods();

  const handlePayment = async () => {
    if (!user || !plan || !selectedPaymentMethod) {
      toast.error('يرجى اختيار طريقة الدفع');
      return;
    }

    setProcessing(true);

    try {
      const paymentRequest: any = {
        userId: user.uid,
        planId: plan.id,
        amount: plan.price,
        currency: 'EGP',
        paymentMethod: selectedPaymentMethod as any,
      };
      if (selectedPaymentMethod === 'vodafone') {
        paymentRequest.phone = walletPhone;
      }

      const result = await PaymentService.createPayment(paymentRequest);

      if (result.success) {
        if (result.paymentUrl) {
          // Redirect to payment gateway
          window.location.href = result.paymentUrl;
        } else {
          // Manual payment - show instructions
          // Create subscription immediately for manual payments
          try {
            const now = new Date();
            const endDate = new Date(now.getTime() + plan.duration * 24 * 60 * 60 * 1000);
            const subscriptionPayload = {
              userId: user.uid,
              plan,
              status: 'active',
              startDate: now,
              endDate,
              autoRenew: false,
              paymentMethod: selectedPaymentMethod,
              transactionId: result.transactionId
            } as const;

            await SubscriptionService.createSubscription(subscriptionPayload as any);

            // Persist locally as a fallback for environments without Firebase
            try {
              const key = `subscription_user_${user.uid}`;
              localStorage.setItem(key, JSON.stringify(subscriptionPayload));
            } catch {}
            toast.success('تم تفعيل اشتراكك بنجاح.');
          } catch (e) {
            toast.error('تم إنشاء طلب الدفع لكن فشل حفظ الاشتراك.');
          }
          navigate('/payment/manual', { 
            state: { 
              transactionId: result.transactionId,
              plan: plan 
            } 
          });
        }
      } else {
        toast.error(result.error || 'حدث خطأ في معالجة الدفع');
      }
    } catch (error) {
      toast.error('حدث خطأ غير متوقع');
    } finally {
      setProcessing(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full text-center">
          <XCircle className="mx-auto h-12 w-12 text-red-500" />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            تسجيل الدخول مطلوب
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            يجب عليك تسجيل الدخول لإتمام عملية الدفع
          </p>
          <div className="mt-6">
            <button
              onClick={() => navigate('/login')}
              className="btn-primary"
            >
              تسجيل الدخول
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="animate-spin h-8 w-8 text-primary-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
            إتمام عملية الدفع
          </h1>
          <p className="text-lg text-gray-600">
            اختر طريقة الدفع المناسبة لك
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Plan Summary */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              ملخص الطلب
            </h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">الخطة:</span>
                <span className="font-medium">{plan.name}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600">المدة:</span>
                <span className="font-medium">{plan.duration} يوم</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600">المبلغ:</span>
                <span className="font-bold text-lg text-primary-600">
                  {plan.price} جنيه مصري
                </span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="font-medium text-gray-900 mb-3">الميزات المتضمنة:</h3>
              <ul className="space-y-2">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 ml-2" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              طرق الدفع المتاحة
            </h2>

            <div className="space-y-4">
              {paymentMethods.concat([{ id: 'vodafone', name: 'Vodafone Cash', description: 'دفع عبر محفظة فودافون كاش' }]).map((method) => (
                <div
                  key={method.id}
                  className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                    selectedPaymentMethod === method.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedPaymentMethod(method.id)}
                >
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      {method.id === 'paymob' && (
                        <CreditCard className="w-6 h-6 text-blue-600" />
                      )}
                      {method.id === 'fawry' && (
                        <Smartphone className="w-6 h-6 text-green-600" />
                      )}
                      {method.id === 'manual' && (
                        <Banknote className="w-6 h-6 text-yellow-600" />
                      )}
                      {method.id === 'vodafone' && (
                        <Smartphone className="w-6 h-6 text-red-600" />
                      )}
                    </div>
                    <div className="mr-3">
                      <h3 className="font-medium text-gray-900">
                        {method.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {method.description}
                      </p>
                    </div>
                    <div className="mr-auto">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={selectedPaymentMethod === method.id}
                        onChange={() => setSelectedPaymentMethod(method.id)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {selectedPaymentMethod === 'vodafone' && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">رقم محفظة فودافون</label>
                <input
                  type="tel"
                  value={walletPhone}
                  onChange={(e) => setWalletPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="input-field"
                />
              </div>
            )}

            <div className="mt-6 pt-6 border-t border-gray-200">
              <button
                onClick={handlePayment}
                disabled={!selectedPaymentMethod || processing}
                className="w-full btn-primary flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {processing ? (
                  <>
                    <Loader className="w-5 h-5 ml-2 animate-spin" />
                    جاري المعالجة...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5 ml-2" />
                    إتمام الدفع
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 text-center">
              <p className="text-xs text-gray-500">
                بالضغط على "إتمام الدفع" أنت توافق على{' '}
                <a href="/terms" className="text-primary-600 hover:text-primary-700">
                  شروط الاستخدام
                </a>
                {' '}و{' '}
                <a href="/privacy" className="text-primary-600 hover:text-primary-700">
                  سياسة الخصوصية
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
