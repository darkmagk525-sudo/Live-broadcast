import React, { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

interface SettingsData {
  defaultPaymentMethod: 'paymob' | 'fawry' | 'manual';
  autoRenew: boolean;
}

const SettingsPage: React.FC = () => {
  const { user } = useAuth();
  const [displayName, setDisplayName] = useState('');
  const [settings, setSettings] = useState<SettingsData>({
    defaultPaymentMethod: 'manual',
    autoRenew: false,
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setDisplayName(user?.displayName || '');
    try {
      const raw = localStorage.getItem(`settings_user_${user?.uid}`);
      if (raw) {
        const parsed = JSON.parse(raw) as SettingsData;
        setSettings(prev => ({ ...prev, ...parsed }));
      }
    } catch {}
  }, [user?.uid, user?.displayName]);

  const handleSave = async () => {
    setSaving(true);
    try {
      // Persist locally until backend/Firebase is enabled
      localStorage.setItem(`settings_user_${user?.uid}`,(JSON.stringify(settings)));
      toast.success('تم حفظ الإعدادات بنجاح');
    } catch {
      toast.error('تعذر حفظ الإعدادات');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-6">الإعدادات</h1>

        <div className="space-y-6">
          {/* Profile */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">الملف الشخصي</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">الاسم</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="input-field"
                  placeholder="اسم العرض"
                />
              </div>
              <p className="text-sm text-gray-500">البريد: {user?.email}</p>
            </div>
          </div>

          {/* Subscription */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">الاشتراك</h2>
            <div className="flex items-center">
              <input
                id="autoRenew"
                type="checkbox"
                checked={settings.autoRenew}
                onChange={(e) => setSettings({ ...settings, autoRenew: e.target.checked })}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label htmlFor="autoRenew" className="mr-2 text-sm text-gray-700">تجديد تلقائي للاشتراك</label>
            </div>
          </div>

          {/* Payments */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">الدفع</h2>
            <div>
              <label className="block text-sm text-gray-700 mb-1">طريقة الدفع الافتراضية</label>
              <select
                value={settings.defaultPaymentMethod}
                onChange={(e) => setSettings({ ...settings, defaultPaymentMethod: e.target.value as SettingsData['defaultPaymentMethod'] })}
                className="input-field"
              >
                <option value="paymob">PayMob</option>
                <option value="fawry">Fawry</option>
                <option value="manual">دفع يدوي</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end">
            <button onClick={handleSave} disabled={saving} className="btn-primary disabled:opacity-50">
              {saving ? 'جار الحفظ...' : 'حفظ الإعدادات'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;


