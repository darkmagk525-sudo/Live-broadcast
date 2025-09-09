import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const PaymentSuccessPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const txn = params.get('txn');
  const planId = params.get('planId');
  const method = params.get('method');

  useEffect(() => {
    if (txn) {
      toast.success('تم الدفع بنجاح');
    }
  }, [txn]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md">
        <CheckCircle className="w-12 h-12 text-green-600 mx-auto" />
        <h1 className="mt-4 text-2xl font-bold text-gray-900">تمت العملية بنجاح</h1>
        <p className="mt-2 text-gray-600">رقم العملية: {txn}</p>
        <p className="mt-1 text-gray-600">الخطة: {planId} — الطريقة: {method}</p>
        <div className="mt-6 space-x-2 space-x-reverse">
          <button onClick={() => navigate('/streams')} className="btn-primary">مشاهدة البث</button>
          <button onClick={() => navigate('/pricing')} className="btn-secondary">الخطط</button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;


