import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">من نحن</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            منصة بث مباشر متكاملة تتيح لك مشاهدة البثوث من YouTube وFacebook بجودة عالية، مع نظام اشتراكات مرن وتجربة استخدام سلسة باللغة العربية.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">رؤيتنا</h3>
            <p className="text-gray-600">تقديم أفضل تجربة مشاهدة عربية للبث المباشر بمحتوى مميز وبأعلى درجات الاستقرار.</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">رسالتنا</h3>
            <p className="text-gray-600">أن نوفّر منصة سهلة وآمنة للمشاهدين وصنّاع المحتوى مع دعم فني فعّال.</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">قيمنا</h3>
            <p className="text-gray-600">الجودة، الموثوقية، الخصوصية، وتجربة مستخدم ممتازة.</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">ماذا نقدّم؟</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>بث مباشر عالي الجودة بدون تقطيع</li>
            <li>دعم فني متواصل 24/7</li>
            <li>خطط اشتراك مرنة وأسعار مناسبة</li>
            <li>واجهة عربية كاملة وسهلة الاستخدام</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;


