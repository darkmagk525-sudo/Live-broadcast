import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader } from 'lucide-react';
import toast from 'react-hot-toast';

const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast.error('يرجى ملء كل الحقول');
      return;
    }
    setSubmitting(true);
    try {
      // محاكاة إرسال الرسالة - يمكن توصيلها بـ Email API لاحقاً
      await new Promise((res) => setTimeout(res, 800));
      toast.success('تم إرسال رسالتك بنجاح');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      toast.error('تعذر الإرسال، حاول مرة أخرى');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-3">اتصل بنا</h1>
          <p className="text-lg text-gray-600">يسعدنا تواصلك لأي استفسار أو دعم فني</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">أرسل رسالة</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الاسم</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="اسمك الكامل"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="example@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الرسالة</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="اكتب رسالتك هنا"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full flex items-center justify-center disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader className="w-5 h-5 ml-2 animate-spin" />
                    جاري الإرسال...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 ml-2" />
                    إرسال
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">معلومات التواصل</h3>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-green-600 ml-2" />
                  <span>+201234567890</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-blue-600 ml-2" />
                  <span>support@example.com</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-purple-600 ml-2" />
                  <span>القاهرة، مصر</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;


