# نظام موعدك - Maw3dk

<div align="center">
  <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=200&h=200&fit=crop" alt="Maw3dk Logo" width="100" style="border-radius: 20px;"/>
  <h3>نظام إدارة المواعيد والخدمات للمنشآت الصغيرة والمتوسطة</h3>
  <p>🇸🇦 مصمم خصيصاً للسوق السعودي - دعم كامل للغة العربية وRTL</p>
</div>

## 📋 نظرة عامة

**موعدك** هو نظام إلكتروني متكامل لإدارة المواعيد والخدمات للمنشآت الخدمية (الصالونات، العيادات، مراكز التدريب) في المملكة العربية السعودية. يتيح النظام للعملاء حجز المواعيد بسهولة على مدار 24 ساعة، وللمنشآت إدارة عملياتها بكفاءة من خلال لوحة تحكم متقدمة.

### ✨ المميزات الرئيسية

- 🎯 **حجز ذكي**: حجز موعد في أقل من 45 ثانية
- 🔔 **تنبيهات تلقائية**: تذكير قبل 24 ساعة وساعتين من الموعد
- 📊 **تقارير وإحصائيات**: تحليلات فورية لأداء المنشأة
- 🌐 **دعم كامل للعربية**: واجهة RTL مع خطوط عربية
- 📱 **تصميم متجاوب**: يعمل على جميع الأجهزة
- 🔒 **أمان عالي**: تشفير البيانات وحماية الخصوصية

## 🏗️ هيكل المشروع

```
maw3dk/
├── 📁 frontend/          # واجهة المستخدم (React + TypeScript)
│   ├── src/
│   │   ├── components/   # المكونات المشتركة
│   │   ├── pages/        # صفحات التطبيق
│   │   ├── context/      # سياقات React
│   │   ├── hooks/        # Hooks مخصصة
│   │   ├── types/        # أنواع TypeScript
│   │   └── utils/        # دوال مساعدة
│   └── public/           # الملفات الثابتة
│
├── 📁 backend/           # الخادم الخلفي (Node.js + Express)
│   ├── src/
│   │   ├── domain/       # طبقة Domain (Clean Architecture)
│   │   ├── application/  # طبقة Application
│   │   ├── infrastructure/ # طبقة Infrastructure
│   │   └── interfaces/   # طبقة Interfaces
│   └── prisma/           # مخطط قاعدة البيانات
│
└── 📁 docs/              # التوثيق
```

## 🚀 التقنيات المستخدمة

### Frontend
- ⚛️ **React 18** - مكتبة واجهات المستخدم
- 📘 **TypeScript** - لغة البرمجة
- 🎨 **Tailwind CSS** - إطار التصميم
- 🎬 **Framer Motion** - الرسوم المتحركة
- 📊 **Recharts** - الرسوم البيانية
- 🔔 **React Hot Toast** - الإشعارات

### Backend
- 🟢 **Node.js** - بيئة التشغيل
- 🚂 **Express.js** - إطار العمل
- 📘 **TypeScript** - لغة البرمجة
- 🗄️ **Prisma** - ORM لقاعدة البيانات
- 🐬 **MySQL** - قاعدة البيانات
- 🔐 **JWT** - المصادقة
- 📝 **Winston** - التسجيل

## 📦 متطلبات التشغيل

- **Node.js**: v18.0.0 أو أحدث
- **npm**: v9.0.0 أو أحدث
- **MySQL**: v8.0 أو أحدث

## 🔧 التثبيت والتشغيل

### 1. استنساخ المشروع

```bash
git clone https://github.com/yourusername/maw3dk.git
cd maw3dk
```

### 2. إعداد الواجهة الأمامية (Frontend)

```bash
cd frontend
npm install
```

إنشاء ملف `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

تشغيل خادم التطوير:
```bash
npm run dev
```

### 3. إعداد الخلفية (Backend)

```bash
cd backend
npm install
```

إنشاء ملف `.env`:
```env
# Database
DATABASE_URL="mysql://username:password@localhost:3306/maw3dk_db"

# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h
```

تشغيل migrations:
```bash
npx prisma migrate dev
npx prisma generate
```

تشغيل خادم التطوير:
```bash
npm run dev
```

## 📱 الصفحات الرئيسية

### واجهة العميل
- 🏠 **الرئيسية** - عرض عام للخدمات
- 🔐 **تسجيل الدخول** - للعملاء
- 📝 **إنشاء حساب** - تسجيل عميل جديد
- 🛍️ **الخدمات** - استعراض الخدمات المتاحة
- 📅 **حجز موعد** - خطوات الحجز
- 📋 **مواعيدي** - إدارة الحجوزات
- 👤 **ملفي** - الملف الشخصي

### لوحة التحكم الإدارية
- 📊 **لوحة التحكم** - إحصائيات ورسوم بيانية
- 📅 **الحجوزات** - إدارة المواعيد
- ✂️ **الخدمات** - إدارة الخدمات
- 👥 **الموظفين** - إدارة فريق العمل
- 🧑‍💼 **العملاء** - إدارة بيانات العملاء
- 📈 **التقارير** - تقارير وتحليلات
- ⚙️ **الإعدادات** - إعدادات النظام

## 🔐 بيانات تجريبية

### عميل
- البريد: `client@maw3dk.com`
- كلمة المرور: `client123`

### مدير
- البريد: `admin@maw3dk.com`
- كلمة المرور: `admin123`

## 🧪 الاختبارات

```bash
# Frontend
cd frontend
npm run test

# Backend
cd backend
npm run test
```

## 📚 API Endpoints

### المصادقة
- `POST /api/auth/client/register` - تسجيل عميل جديد
- `POST /api/auth/client/login` - تسجيل دخول العميل
- `POST /api/auth/admin/login` - تسجيل دخول المدير
- `POST /api/auth/refresh-token` - تحديث الرمز
- `POST /api/auth/logout` - تسجيل الخروج

### الحجوزات
- `GET /api/appointments` - قائمة الحجوزات
- `GET /api/appointments/:id` - تفاصيل موعد
- `POST /api/appointments` - إنشاء موعد جديد
- `PATCH /api/appointments/:id` - تحديث موعد
- `DELETE /api/appointments/:id` - إلغاء موعد

### الخدمات
- `GET /api/services` - قائمة الخدمات
- `GET /api/services/:id` - تفاصيل خدمة
- `POST /api/services` - إضافة خدمة (Admin)
- `PATCH /api/services/:id` - تحديث خدمة (Admin)
- `DELETE /api/services/:id` - حذف خدمة (Admin)

## 🎨 لوحة الألوان

| اللون | الكود | الاستخدام |
|-------|-------|-----------|
| Navy Blue | `#0B1020` | اللون الرئيسي |
| Emerald Green | `#10B981` | النجاح والتفعيل |
| Gold Light | `#FACC15` | التأكيد والـ KPIs |
| Snow White | `#F9FAFB` | الخلفيات |

## 📄 الترخيص

هذا المشروع مرخص بموجب [MIT License](LICENSE).

## 🤝 المساهمة

نرحب بمساهماتكم! يرجى اتباع الخطوات التالية:

1. Fork المشروع
2. إنشاء فرع للميزة (`git checkout -b feature/amazing-feature`)
3. Commit التغييرات (`git commit -m 'Add amazing feature'`)
4. Push للفرع (`git push origin feature/amazing-feature`)
5. فتح Pull Request

## 📧 التواصل

- البريد الإلكتروني: info@maw3dk.com
- الموقع: [www.maw3dk.com](https://www.maw3dk.com)
- تويتر: [@maw3dk](https://twitter.com/maw3dk)

---

<div align="center">
  <p>صُنع ب❤️ في المملكة العربية السعودية</p>
  <p>© 2026 موعدك. جميع الحقوق محفوظة.</p>
</div>
