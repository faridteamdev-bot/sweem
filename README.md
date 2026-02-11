# سوییم (Sweem) - پلتفرم جامع انجمن شنای ایران

پلتفرم جامع مدیریت شناگران، مسابقات، اخبار و فروشگاه تجهیزات شنا

## درباره پروژه

سوییم یک Progressive Web Application (PWA) کامل برای مدیریت انجمن شنای ایران است که شامل موارد زیر می‌باشد:

- مدیریت پروفایل شناگران و رکوردها
- سیستم اخبار و مقالات
- مدیریت مسابقات و نتایج
- فروشگاه تجهیزات شنا
- تایم‌لاین رویدادها
- سیستم دنبال‌کنندگان
- پنل مدیریت کامل

## تکنولوژی‌ها

### Frontend
- **Next.js 16** - فریمورک React با App Router
- **TypeScript** - تایپ‌های استاتیک
- **Tailwind CSS v4** - استایل‌دهی
- **Neomorphism Design** - طراحی مدرن
- **Animate.css** - انیمیشن‌ها
- **PWA** - قابلیت نصب به عنوان اپلیکیشن

### Backend
- **Next.js Server Actions** - بک‌اند serverless
- **PostgreSQL (Neon)** - دیتابیس
- **Cookie-based Authentication** - احراز هویت
- **OTP Login** - ورود با کد یکبار مصرف

### Admin Panel
- **Bootstrap 5 RTL** - پنل مدیریت
- **Bootstrap Icons** - آیکون‌ها

## ساختار پروژه

```
sweem/
├── app/                          # صفحات و روت‌های Next.js
│   ├── admin/                    # پنل مدیریت
│   ├── auth/                    # ورود و ثبت‌نام
│   ├── swimmers/                # لیست و جزئیات شناگران
│   ├── news/                    # اخبار
│   ├── shop/                    # فروشگاه
│   ├── competitions/            # مسابقات
│   ├── timeline/                # تایم‌لاین رویدادها
│   └── profile/                 # پروفایل کاربر
├── components/                  # کامپوننت‌های قابل استفاده مجدد
├── lib/                        # توابع و اکشن‌ها
├── scripts/                    # اسکریپت‌های SQL
└── public/                     # فایل‌های استاتیک
```

## سیستم تم (Theme System)

پروژه دارای سیستم تم کامل Light/Dark است:

### Light Mode (حالت روشن)
- پس‌زمینه: آبی روشن (#dbe9f7)
- **متن‌ها: مشکی (#000000)**
- دکمه Primary: پس‌زمینه آبی، متن سفید
- دکمه Secondary/Outline/Ghost: متن مشکی

### Dark Mode (حالت تاریک)
- پس‌زمینه: تیره (#0f1419)
- **متن‌ها: سفید (#ffffff)**
- دکمه Primary: پس‌زمینه آبی، متن مشکی
- دکمه Secondary/Outline/Ghost: متن سفید

### تغییر تم
از دکمه تغییر تم در سایدبار یا هدر استفاده کنید.

## دسترسی به پنل مدیریت

### آدرس پنل ادمین
```
http://localhost:3000/admin
```

### اطلاعات ورود پیش‌فرض

**ایمیل:** admin@sweem.ir  
**رمز عبور:** admin123

**هشدار امنیتی**: این اطلاعات فقط برای محیط development است!

## نصب و راه‌اندازی

### پیش‌نیازها
- Node.js 18+
- PostgreSQL Database (Neon)

### نصب
```bash
# کلون پروژه
git clone [repository-url]

# نصب وابستگی‌ها
npm install

# تنظیم متغیرهای محیطی
# فایل .env.local ایجاد کنید
DATABASE_URL=your_neon_database_url

# اجرای پروژه
npm run dev
```

برای راهنمای کامل‌تر، فایل `RUN.txt` را مطالعه کنید.

## امنیت

- Parameterized queries جهت جلوگیری از SQL Injection
- HttpOnly cookies برای session
- Server-side validation
- OTP با زمان انقضا
- Role-based access control

## لایسنس

این پروژه تحت لایسنس MIT منتشر شده است.

---

توسعه یافته توسط v0 by Vercel
"# sweem" 
