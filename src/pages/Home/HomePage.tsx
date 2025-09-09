import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Play, Shield, Clock, Users, Star, ArrowLeft } from 'lucide-react';

const HomePage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
              منصة البث المباشر
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              استمتع بمشاهدة البث المباشر عالي الجودة من YouTube وFacebook 
              مع نظام اشتراكات آمن وموثوق
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {user ? (
                <Link
                  to="/streams"
                  className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center"
                >
                  <Play className="w-5 h-5 ml-2" />
                  مشاهدة البث المباشر
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg transition-colors"
                  >
                    إنشاء حساب مجاني
                  </Link>
                  <Link
                    to="/login"
                    className="border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-3 rounded-lg font-semibold text-lg transition-colors"
                  >
                    تسجيل الدخول
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              لماذا تختار منصتنا؟
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم لك أفضل تجربة مشاهدة للبث المباشر مع ميزات متقدمة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                بث مباشر عالي الجودة
              </h3>
              <p className="text-gray-600">
                استمتع بجودة HD مع عدم انقطاع في البث
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                أمان وخصوصية
              </h3>
              <p className="text-gray-600">
                بياناتك محمية بأعلى معايير الأمان
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                متاح 24/7
              </h3>
              <p className="text-gray-600">
                خدمة دعم فني متاحة على مدار الساعة
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                مجتمع نشط
              </h3>
              <p className="text-gray-600">
                انضم إلى آلاف المشتركين الراضين
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Preview */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              خطط بأسعار تنافسية
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              اختر الخطة التي تناسبك واستمتع بجميع الميزات
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                الخطة الشهرية
              </h3>
              <div className="text-3xl font-bold text-primary-600 mb-4">
                50 جنيه
              </div>
              <p className="text-gray-600 mb-4">
                مثالية للاستخدام الشخصي
              </p>
              <Link
                to="/pricing"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                عرض التفاصيل
              </Link>
            </div>

            <div className="bg-primary-50 rounded-lg p-6 text-center border-2 border-primary-200">
              <div className="flex items-center justify-center mb-2">
                <Star className="w-5 h-5 text-yellow-500 ml-1" />
                <span className="text-sm font-medium text-primary-600">الأكثر شعبية</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                الخطة الربع سنوية
              </h3>
              <div className="text-3xl font-bold text-primary-600 mb-4">
                120 جنيه
              </div>
              <p className="text-gray-600 mb-4">
                توفير 20% مع ميزات إضافية
              </p>
              <Link
                to="/pricing"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                عرض التفاصيل
              </Link>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                الخطة السنوية
              </h3>
              <div className="text-3xl font-bold text-primary-600 mb-4">
                400 جنيه
              </div>
              <p className="text-gray-600 mb-4">
                أفضل قيمة مع توفير 33%
              </p>
              <Link
                to="/pricing"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                عرض التفاصيل
              </Link>
            </div>
          </div>

          <div className="text-center mt-8">
            <Link
              to="/pricing"
              className="inline-flex items-center bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              عرض جميع الخطط
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Link>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            ابدأ رحلتك اليوم
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            انضم إلى آلاف المشتركين واستمتع بأفضل تجربة بث مباشر
          </p>
          {!user && (
            <Link
              to="/register"
              className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg transition-colors inline-block"
            >
              إنشاء حساب مجاني
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
