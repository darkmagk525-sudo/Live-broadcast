# منصة البث المباشر

منصة متخصصة في عرض البث المباشر من YouTube وFacebook مع نظام اشتراكات آمن وموثوق.

## الميزات

- 🎥 **بث مباشر مدمج**: دعم YouTube وFacebook
- 🔐 **نظام مصادقة**: تسجيل دخول آمن باستخدام Firebase
- 💳 **نظام اشتراكات**: خطط مرنة مع إدارة تلقائية
- 🛡️ **حماية الصفحات**: حماية المحتوى للمشتركين فقط
- 💰 **بوابات دفع**: دعم PayMob وFawryPay
- 📱 **تصميم متجاوب**: يعمل على جميع الأجهزة
- 🌐 **دعم اللغة العربية**: واجهة باللغة العربية

## التقنيات المستخدمة

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **State Management**: React Hooks
- **Routing**: React Router v6
- **Notifications**: React Hot Toast
- **Icons**: Lucide React

## متطلبات التشغيل

- Node.js 16+ 
- npm أو yarn
- حساب Firebase
- حساب PayMob أو FawryPay (اختياري)

## التثبيت والتشغيل

### 1. تثبيت التبعيات

```bash
npm install
```

### 2. إعداد متغيرات البيئة

انسخ ملف `env.example` إلى `.env` واملأ القيم:

```bash
cp env.example .env
```

املأ المتغيرات التالية:

```env
# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id

# Payment Gateway Configuration (اختياري)
REACT_APP_PAYMOB_API_KEY=your_paymob_api_key
REACT_APP_PAYMOB_INTEGRATION_ID=your_paymob_integration_id
REACT_APP_FAWRY_MERCHANT_CODE=your_fawry_merchant_code
REACT_APP_FAWRY_SECURITY_KEY=your_fawry_security_key
```

### 3. إعداد Firebase

1. أنشئ مشروع جديد في [Firebase Console](https://console.firebase.google.com/)
2. فعّل Authentication واختر Email/Password
3. أنشئ قاعدة بيانات Firestore
4. انسخ بيانات التكوين إلى ملف `.env`

### 4. تشغيل التطبيق

```bash
npm start
```

سيفتح التطبيق في المتصفح على `http://localhost:3000`

## هيكل المشروع

```
src/
├── components/          # المكونات القابلة لإعادة الاستخدام
│   ├── Layout/         # مكونات التخطيط
│   └── Stream/         # مكونات البث المباشر
├── hooks/              # React Hooks مخصصة
├── pages/              # صفحات التطبيق
│   ├── Auth/          # صفحات المصادقة
│   ├── Home/          # الصفحة الرئيسية
│   ├── Pricing/       # صفحة الأسعار
│   └── Streams/       # صفحة البث المباشر
├── services/           # خدمات Firebase
├── types/              # تعريفات TypeScript
└── config/             # إعدادات التطبيق
```

## الميزات المخطط لها

- [ ] لوحة تحكم إدارية متقدمة
- [ ] نظام إشعارات
- [ ] دعم المزيد من منصات البث
- [ ] تطبيق جوال
- [ ] نظام تقييمات ومراجعات
- [ ] دعم الدفع بالعملات المشفرة

## المساهمة

نرحب بالمساهمات! يرجى:

1. عمل Fork للمشروع
2. إنشاء branch جديد للميزة
3. عمل Commit للتغييرات
4. عمل Push للـ branch
5. إنشاء Pull Request

## الترخيص

هذا المشروع مرخص تحت رخصة MIT - راجع ملف [LICENSE](LICENSE) للتفاصيل.

## الدعم

للحصول على الدعم، يرجى التواصل عبر:

- البريد الإلكتروني: support@example.com
- تويتر: @example
- GitHub Issues

## الشكر

شكر خاص لجميع المساهمين والمطورين الذين ساعدوا في تطوير هذا المشروع.
"# Live-broadcast" 
