import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { SubscriptionPlan } from '../../types';
import { Check, Star, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const PricingPage: React.FC = () => {
  const { user } = useAuth();
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock data - في التطبيق الحقيقي سيتم جلبها من قاعدة البيانات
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

    setTimeout(() => {
      setPlans(mockPlans);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSubscribe = (plan: SubscriptionPlan) => {
    if (!user) {
      toast.error('يجب تسجيل الدخول أولاً');
      return;
    }

    // توجيه المستخدم لصفحة الدفع
    window.location.href = `/payment/${plan.id}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            خطط الاشتراك
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            اختر الخطة التي تناسبك واستمتع بمشاهدة البث المباشر عالي الجودة
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl shadow-lg p-8 ${
                plan.isPopular ? 'ring-2 ring-primary-500 transform scale-105' : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
                    <Star className="w-4 h-4 ml-1" />
                    الأكثر شعبية
                  </div>
                </div>
              )}

              {/* Plan Name */}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-extrabold text-gray-900">
                    {plan.price}
                  </span>
                  <span className="text-lg text-gray-500 mr-1">
                    جنيه مصري
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  لمدة {plan.duration} يوم
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 ml-2 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Subscribe Button */}
              <button
                onClick={() => handleSubscribe(plan)}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                  plan.isPopular
                    ? 'bg-primary-600 hover:bg-primary-700 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                }`}
              >
                {user ? (
                  <div className="flex items-center justify-center">
                    <CreditCard className="w-5 h-5 ml-2" />
                    اشترك الآن
                  </div>
                ) : (
                  <Link to="/register" className="block">
                    إنشاء حساب والاشتراك
                  </Link>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-lg shadow-md p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              لماذا تختار منصتنا؟
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Check className="w-6 h-6 text-primary-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">جودة عالية</h4>
                <p className="text-gray-600 text-sm">
                  بث مباشر عالي الجودة بدون انقطاع
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Check className="w-6 h-6 text-primary-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">دعم فني</h4>
                <p className="text-gray-600 text-sm">
                  دعم فني متاح 24/7 لمساعدتك
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Check className="w-6 h-6 text-primary-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">أمان وخصوصية</h4>
                <p className="text-gray-600 text-sm">
                  بياناتك محمية بأعلى معايير الأمان
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
