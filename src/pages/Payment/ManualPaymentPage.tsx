import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Copy, CheckCircle, Phone, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

const ManualPaymentPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  
  const { transactionId, plan } = location.state || {};

  if (!transactionId || !plan) {
    navigate('/pricing');
    return null;
  }

  const bankDetails = {
    bankName: 'البنك الأهلي المصري',
    accountName: 'منصة البث المباشر',
    accountNumber: '12345678901234567890',
    iban: 'EG12345678901234567890123456',
    swiftCode: 'NBELEGCX'
  };

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      toast.success('تم نسخ النص');
      setTimeout(() => setCopiedField(null), 2000);
    } catch (error) {
      toast.error('فشل في نسخ النص');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-4" />
          <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
            تعليمات الدفع اليدوي
          </h1>
          <p className="text-lg text-gray-600">
            رقم المعاملة: <span className="font-mono font-bold">{transactionId}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Payment Instructions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              تعليمات الدفع
            </h2>
            
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-medium text-blue-900 mb-2">
                  المبلغ المطلوب
                </h3>
                <p className="text-2xl font-bold text-blue-600">
                  {plan.price} جنيه مصري
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-medium text-gray-900">خطوات الدفع:</h3>
                <ol className="list-decimal list-inside space-y-2 text-gray-700">
                  <li>قم بتحويل المبلغ إلى الحساب البنكي المذكور أدناه</li>
                  <li>احتفظ بإيصال التحويل</li>
                  <li>أرسل إيصال التحويل عبر الواتساب أو البريد الإلكتروني</li>
                  <li>سيتم تفعيل اشتراكك خلال 24 ساعة</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Bank Details */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              بيانات الحساب البنكي
            </h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">اسم البنك:</span>
                <div className="flex items-center">
                  <span className="font-medium">{bankDetails.bankName}</span>
                </div>
              </div>

              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">اسم الحساب:</span>
                <div className="flex items-center">
                  <span className="font-medium">{bankDetails.accountName}</span>
                </div>
              </div>

              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">رقم الحساب:</span>
                <div className="flex items-center">
                  <span className="font-mono font-medium">{bankDetails.accountNumber}</span>
                  <button
                    onClick={() => copyToClipboard(bankDetails.accountNumber, 'account')}
                    className="mr-2 p-1 text-gray-400 hover:text-gray-600"
                  >
                    {copiedField === 'account' ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">IBAN:</span>
                <div className="flex items-center">
                  <span className="font-mono font-medium text-sm">{bankDetails.iban}</span>
                  <button
                    onClick={() => copyToClipboard(bankDetails.iban, 'iban')}
                    className="mr-2 p-1 text-gray-400 hover:text-gray-600"
                  >
                    {copiedField === 'iban' ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Swift Code:</span>
                <div className="flex items-center">
                  <span className="font-mono font-medium">{bankDetails.swiftCode}</span>
                  <button
                    onClick={() => copyToClipboard(bankDetails.swiftCode, 'swift')}
                    className="mr-2 p-1 text-gray-400 hover:text-gray-600"
                  >
                    {copiedField === 'swift' ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            معلومات التواصل
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Phone className="w-6 h-6 text-green-600" />
              </div>
              <div className="mr-3">
                <p className="text-sm font-medium text-gray-900">واتساب</p>
                <p className="text-sm text-gray-600">+201234567890</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <div className="mr-3">
                <p className="text-sm font-medium text-gray-900">البريد الإلكتروني</p>
                <p className="text-sm text-gray-600">support@example.com</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <MapPin className="w-6 h-6 text-purple-600" />
              </div>
              <div className="mr-3">
                <p className="text-sm font-medium text-gray-900">العنوان</p>
                <p className="text-sm text-gray-600">القاهرة، مصر</p>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-medium text-yellow-800 mb-2">
            ملاحظات مهمة:
          </h3>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• تأكد من إدخال رقم المعاملة في ملاحظات التحويل</li>
            <li>• احتفظ بإيصال التحويل حتى يتم تفعيل اشتراكك</li>
            <li>• سيتم تفعيل اشتراكك خلال 24 ساعة من إرسال الإيصال</li>
            <li>• في حالة عدم التفعيل خلال 48 ساعة، يرجى التواصل معنا</li>
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/streams')}
            className="btn-primary"
          >
            العودة للبث المباشر
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManualPaymentPage;
