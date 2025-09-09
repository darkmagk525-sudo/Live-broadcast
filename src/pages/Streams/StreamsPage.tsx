import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useSubscription } from '../../hooks/useSubscription';
import StreamPlayer from '../../components/Stream/StreamPlayer';
import { StreamSource } from '../../types';
import { Lock, Play, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const StreamsPage: React.FC = () => {
  const { user } = useAuth();
  const { hasActiveSubscription, loading: subscriptionLoading } = useSubscription();
  const [streams, setStreams] = useState<StreamSource[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock data - في التطبيق الحقيقي سيتم جلبها من قاعدة البيانات
  useEffect(() => {
    const mockStreams: StreamSource[] = [
      {
        id: '1',
        platform: 'youtube',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        title: 'البث المباشر الرئيسي',
        description: 'البث المباشر الرئيسي للمنصة',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '2',
        platform: 'facebook',
        url: 'https://www.facebook.com/watch/live/?v=123456789',
        title: 'البث المباشر الاحتياطي',
        description: 'البث المباشر الاحتياطي من Facebook',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    setTimeout(() => {
      setStreams(mockStreams);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading || subscriptionLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  // إذا لم يكن المستخدم مسجل دخول
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full text-center">
          <Lock className="mx-auto h-12 w-12 text-gray-400" />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            تسجيل الدخول مطلوب
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            يجب عليك تسجيل الدخول لمشاهدة البث المباشر
          </p>
          <div className="mt-6 space-y-3">
            <Link
              to="/login"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              تسجيل الدخول
            </Link>
            <Link
              to="/register"
              className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              إنشاء حساب جديد
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // إذا لم يكن لديه اشتراك نشط
  if (!hasActiveSubscription) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-yellow-500" />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            اشتراك مطلوب
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            يجب عليك الاشتراك لمشاهدة البث المباشر
          </p>
          <div className="mt-6">
            <Link
              to="/pricing"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              عرض الخطط والأسعار
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
            البث المباشر
          </h1>
          <p className="text-lg text-gray-600">
            استمتع بمشاهدة البث المباشر عالي الجودة
          </p>
        </div>

        {/* Streams Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {streams.map((stream) => (
            <div key={stream.id} className="card">
              <StreamPlayer stream={stream} />
            </div>
          ))}
        </div>

        {/* No Streams Message */}
        {streams.length === 0 && (
          <div className="text-center py-12">
            <Play className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              لا توجد بثوث مباشرة حالياً
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              تحقق مرة أخرى لاحقاً للبثوث الجديدة
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StreamsPage;
