# دليل إعداد وتشغيل منصة البث المباشر

## 🚀 خطوات التشغيل السريع

### 1. تثبيت التبعيات
```bash
npm install
```

### 2. إعداد متغيرات البيئة
```bash
# انسخ ملف البيئة
cp env.example .env

# املأ المتغيرات في ملف .env
```

### 3. إعداد Firebase
1. اذهب إلى [Firebase Console](https://console.firebase.google.com/)
2. أنشئ مشروع جديد
3. فعّل Authentication → Sign-in method → Email/Password
4. أنشئ قاعدة بيانات Firestore
5. انسخ بيانات التكوين إلى ملف `.env`

### 4. تشغيل التطبيق
```bash
npm start
```

## 📋 الميزات المنجزة

### ✅ نظام المصادقة
- تسجيل دخول وخروج
- إنشاء حساب جديد
- إعادة تعيين كلمة المرور
- حماية الصفحات

### ✅ نظام الاشتراكات
- خطط اشتراك متعددة
- إدارة مدة الاشتراك
- انتهاء تلقائي
- حماية المحتوى

### ✅ البث المباشر
- دعم YouTube وFacebook
- مكونات مدمجة
- واجهة تحكم
- عرض عالي الجودة

### ✅ لوحة التحكم الإدارية
- إدارة البثوث
- إحصائيات المستخدمين
- إضافة/تعديل/حذف البثوث
- تفعيل/إلغاء تفعيل البثوث

### ✅ نظام الدفع
- دعم PayMob
- دعم FawryPay
- دفع يدوي
- صفحات دفع متكاملة

### ✅ التصميم والواجهة
- تصميم متجاوب
- دعم اللغة العربية
- واجهة عصرية
- تجربة مستخدم ممتازة

## 🔧 التكوين المتقدم

### إعداد بوابات الدفع

#### PayMob
1. سجل في [PayMob](https://www.paymob.com/)
2. احصل على API Key و Integration ID
3. أضفها إلى ملف `.env`

#### FawryPay
1. سجل في [FawryPay](https://www.fawry.com/)
2. احصل على Merchant Code و Security Key
3. أضفها إلى ملف `.env`

### إعداد قاعدة البيانات
```javascript
// إنشاء الخطط الافتراضية
import { SubscriptionService } from './src/services/subscriptionService';

// استدعاء هذه الدالة مرة واحدة لإنشاء الخطط
SubscriptionService.createDefaultPlans();
```

## 📱 الصفحات المتاحة

- `/` - الصفحة الرئيسية
- `/login` - تسجيل الدخول
- `/register` - إنشاء حساب
- `/pricing` - خطط الأسعار
- `/streams` - البث المباشر (محمي)
- `/payment/:planId` - صفحة الدفع
- `/admin` - لوحة التحكم (للمديرين فقط)

## 🛡️ الأمان والحماية

- حماية الصفحات بالاشتراك
- تشفير كلمات المرور
- حماية من XSS و CSRF
- التحقق من صحة البيانات
- حماية API endpoints

## 🎨 التخصيص

### تغيير الألوان
عدّل ملف `tailwind.config.js`:
```javascript
colors: {
  primary: {
    // ألوانك المخصصة
  }
}
```

### إضافة خطوط جديدة
عدّل ملف `public/index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;500;600;700&display=swap" rel="stylesheet">
```

## 🚀 النشر

### Netlify
```bash
npm run build
# ارفع مجلد build إلى Netlify
```

### Vercel
```bash
npm run build
# اربط المشروع بـ Vercel
```

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

## 📞 الدعم الفني

للحصول على المساعدة:
- البريد الإلكتروني: support@example.com
- الواتساب: +201234567890
- GitHub Issues

## 📄 الترخيص

هذا المشروع مرخص تحت رخصة MIT.

---

**ملاحظة**: تأكد من تحديث جميع المتغيرات في ملف `.env` قبل التشغيل.
