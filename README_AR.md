# لوحة تحكم Twtheeq - نظام تتبع الزوار

## 📊 نظرة عامة

لوحة تحكم احترافية لتتبع الزوار في الوقت الفعلي مع إمكانية التحكم الكامل بهم، مبنية بـ React + TypeScript + Tailwind CSS 4 و Socket.IO.

## ✨ الميزات الرئيسية

- ✅ **تتبع فوري**: مراقبة الزوار في الوقت الفعلي عبر Socket.IO
- ✅ **إحصائيات شاملة**: إجمالي الزوار، المتصلين، من سجل بيانات، المكتملين
- ✅ **توجيه الزوار**: إعادة توجيه الزوار إلى أي صفحة فوراً
- ✅ **معلومات الجهاز**: IP، المتصفح، نظام التشغيل، الجهاز، الموقع الجغرافي
- ✅ **بيانات شاملة**: عرض جميع البيانات المدخلة من قبل الزائر
- ✅ **تصميم WhatsApp-Style**: واجهة داكنة احترافية
- ✅ **Responsive Design**: يعمل على جميع الأجهزة
- ✅ **نظام مصادقة**: تسجيل دخول آمن

## 🚀 البدء السريع

### 1. التثبيت

```bash
cd /home/ubuntu/twtheeq-admin-dashboard
pnpm install
```

### 2. إعدادات البيئة

تم إنشاء ملف `.env.local` بالفعل مع الإعدادات:

```env
VITE_BACKEND_URL=https://qa-data-center.com
VITE_SOCKET_URL=https://qa-data-center.com
VITE_ADMIN_USERNAME=admin
VITE_ADMIN_PASSWORD=admin123
```

### 3. تشغيل خادم التطوير

```bash
pnpm dev
```

سيفتح على `http://localhost:3001` (أو المنفذ المتاح التالي)

### 4. تسجيل الدخول

استخدم بيانات التجربة:
- **المستخدم**: admin
- **كلمة المرور**: admin123

## 📁 هيكل المشروع

```
client/
├── src/
│   ├── pages/
│   │   ├── Home.tsx              # الصفحة الرئيسية
│   │   └── Login.tsx             # صفحة تسجيل الدخول
│   ├── components/
│   │   ├── DashboardHeader.tsx   # رأس اللوحة مع الإحصائيات
│   │   ├── VisitorsList.tsx      # قائمة الزوار
│   │   ├── VisitorDetails.tsx    # تفاصيل الزائر
│   │   └── RedirectModal.tsx     # نافذة التوجيه
│   ├── contexts/
│   │   ├── SocketContext.tsx     # إدارة Socket.IO
│   │   └── AuthContext.tsx       # إدارة المصادقة
│   ├── App.tsx                   # التطبيق الرئيسي
│   └── index.css                 # الأنماط العامة
└── public/                       # الملفات الثابتة
```

## 🔌 Socket.IO Events

### من Dashboard إلى Backend

```javascript
// الاتصال
socket.emit('admin:join', { adminId: 'admin-123' });

// طلب قائمة الزوار
socket.emit('admin:get-visitors');

// توجيه زائر
socket.emit('admin:redirect-visitor', {
  sessionId: 'visitor-sessionId',
  targetPage: '/step4-payment'
});

// حذف زائر
socket.emit('admin:delete-visitor', {
  sessionId: 'visitor-sessionId'
});
```

### من Backend إلى Dashboard

```javascript
// قائمة الزوار
socket.on('admin:visitors-list', (visitors) => {});

// زائر جديد
socket.on('admin:new-visitor', (visitor) => {});

// تحديث زائر
socket.on('admin:visitor-updated', (visitor) => {});

// زائر غادر
socket.on('admin:visitor-left', (sessionId) => {});

// تغيير صفحة الزائر
socket.on('admin:visitor-page-changed', (data) => {});
```

## 🎨 الألوان والتصميم

### WhatsApp-Style Color Palette

| العنصر | اللون | الكود |
|-------|------|------|
| الخلفية | أسود داكن | `#0d1418` |
| البطاقات | رمادي متوسط | `#2a3942` |
| الشريط الجانبي | رمادي داكن | `#1f2c33` |
| النص | رمادي فاتح | `#e9edef` |
| الأخضر (Accent) | أخضر | `#00a884` |
| أخضر مشرق (Online) | أخضر مشرق | `#25d366` |
| رمادي (Offline) | رمادي | `#8696a0` |

### الخط

- **Primary**: Cairo (العربية والإنجليزية)
- **Fallback**: system-ui, -apple-system, sans-serif

## 📊 هيكل بيانات الزائر

```typescript
interface Visitor {
  sessionId: string;              // رقم تعريفي فريد
  name?: string;                  // اسم الزائر
  phone?: string;                 // رقم الهاتف
  deviceInfo: {
    ipAddress: string;            // عنوان IP
    browser: string;              // المتصفح
    os: string;                   // نظام التشغيل
    device: string;               // نوع الجهاز
    country: string;              // البلد
    city: string;                 // المدينة
    userAgent: string;            // User Agent
  };
  formData: object;               // البيانات المدخلة
  currentPage: string;            // الصفحة الحالية
  history: Array;                 // تاريخ التنقل
  isActive: boolean;              // هل متصل؟
  lastActivity: Date;             // آخر نشاط
  createdAt: Date;                // وقت الإنشاء
  lastUpdated: Date;              // آخر تحديث
  badge?: 'new' | 'active' | 'completed';  // الشارة
}
```

## 🔐 نظام المصادقة

### الحالي (مؤقت)

يستخدم `localStorage` لتخزين حالة المصادقة:

```typescript
localStorage.setItem('isAdminLoggedIn', 'true');
localStorage.setItem('adminUsername', username);
```

### المستقبل (JWT)

يجب استبدال النظام الحالي بـ JWT:

```typescript
POST /api/admin/login
Body: { username, password }
Response: { token, adminInfo }

Headers: { Authorization: 'Bearer <token>' }
```

## 📱 Responsive Design

### Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile Layout

- الإحصائيات في شبكة 2x2
- قائمة الزوار بعرض كامل
- التفاصيل في نافذة منفصلة

## ⚙️ الإعدادات المتقدمة

### تغيير بيانات المصادقة

عدل ملف `.env.local`:

```env
VITE_ADMIN_USERNAME=your_username
VITE_ADMIN_PASSWORD=your_password
```

### تغيير عنوان Backend

عدل ملف `.env.local`:

```env
VITE_BACKEND_URL=https://your-backend.com
VITE_SOCKET_URL=https://your-backend.com
```

## 🐛 استكشاف الأخطاء

### عدم الاتصال بـ Backend

1. تحقق من عنوان URL في `.env.local`
2. تأكد من أن Backend يعمل
3. افتح console في المتصفح للبحث عن الأخطاء

### عدم ظهور الزوار

1. تحقق من اتصال Socket.IO
2. تأكد من أن Backend يرسل البيانات
3. افتح Network tab في Developer Tools

### مشاكل الأداء

1. استخدم React DevTools Profiler
2. تحقق من عدد الزوار الكبير
3. فعّل Pagination إذا لزم الأمر

## 📚 المراجع

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Socket.IO Documentation](https://socket.io)
- [date-fns Documentation](https://date-fns.org)

## 📝 الملاحظات المهمة

### الأمان

⚠️ **تحذير**: نظام المصادقة الحالي مؤقت فقط. قبل الإطلاق على الإنتاج:

1. استبدل localStorage بـ JWT
2. أضف تشفير البيانات الحساسة
3. استخدم HTTPS فقط
4. أضف معدل تحديد الطلبات (Rate Limiting)

### الأداء

- استخدم React.memo للمكونات الثقيلة
- أضف Pagination لقائمة الزوار (50 زائر لكل صفحة)
- استخدم Debounce للبحث (300ms)

## 🤝 المساهمة

لإضافة ميزات جديدة:

1. أنشئ فرع جديد
2. أضف الميزة
3. اختبرها جيداً
4. أرسل Pull Request

## 📞 الدعم

للمساعدة والدعم، تواصل مع فريق التطوير.

---

**تاريخ الإنشاء**: 14 يناير 2026  
**الإصدار**: 1.0.0  
**الحالة**: ✅ جاهز للاستخدام
