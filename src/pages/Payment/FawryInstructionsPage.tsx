import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Smartphone, Copy, CheckCircle } from 'lucide-react';

const FawryInstructionsPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const reference = params.get('ref');
  const planId = params.get('planId');
  const amount = params.get('amount');

  const handleCopy = async () => {
    try {
      if (reference) {
        await navigator.clipboard.writeText(reference);
      }
    } catch {}
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-lg w-full">
        <div className="flex items-center mb-4">
          <Smartphone className="w-8 h-8 text-green-600 ml-3" />
          <h1 className="text-2xl font-bold text-gray-900">الدفع عبر فوري</h1>
        </div>
        <p className="text-gray-600 mb-6">استخدم رقم المرجع التالي للدفع في أقرب منفذ فوري.</p>

        <div className="bg-gray-50 border rounded-lg p-4 flex items-center justify-between mb-4">
          <div>
            <div className="text-sm text-gray-500">رقم المرجع (Fawry Reference)</div>
            <div className="font-mono text-lg">{reference}</div>
          </div>
          <button className="btn-secondary" onClick={handleCopy}><Copy className="w-4 h-4 ml-2" />نسخ</button>
        </div>

        <ul className="list-disc pr-6 text-gray-700 space-y-2 mb-6">
          <li>توجه إلى أقرب منفذ فوري واطلب الدفع لخدمة "اشتراك منصة البث".</li>
          <li>أعط الموظف رقم المرجع المذكور بالأعلى.</li>
          <li>قيمة الدفع: {amount ? `${amount} جنيه` : 'حسب الخطة'}. رقم الخطة: {planId || '-'}</li>
          <li>احتفظ بإيصال الدفع. سيتم تفعيل اشتراكك فور التأكيد.</li>
        </ul>

        <div className="flex items-center text-green-600 mb-4">
          <CheckCircle className="w-5 h-5 ml-2" />
          <span className="text-sm">يمكنك العودة لاحقاً للتحقق من حالة الاشتراك.</span>
        </div>

        <div className="flex justify-end space-x-2 space-x-reverse">
          <button className="btn-secondary" onClick={() => navigate('/pricing')}>الخطط</button>
          <button className="btn-primary" onClick={() => navigate('/streams')}>الانتقال للبث</button>
        </div>
      </div>
    </div>
  );
};

export default FawryInstructionsPage;


