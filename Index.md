# خلاصه پروژه Landing Page شرکت صنایع غذایی بیدستان

## هدف پروژه

طراحی و پیاده‌سازی یک **Landing Page / Portal داخلی سازمانی** برای شرکت صنایع غذایی بیدستان با هدف دسترسی سریع کارکنان به سامانه‌ها و سرویس‌های داخلی شرکت.

خروجی باید روی **Windows Server + IIS** قابل استقرار باشد و بدون نیاز به Build، Node.js، npm یا هر Web Server جانبی اجرا شود.

---

# پرامپت اولیه پروژه

نقش:

به‌عنوان **Senior Front-End Developer، UI/UX Designer سازمانی و Software Architect** یک Landing Page حرفه‌ای، مدرن، Responsive، کاملاً آفلاین و قابل استقرار روی IIS ویندوز برای شرکت صنایع غذایی بیدستان طراحی و پیاده‌سازی کن.

## هدف

این صفحه به‌عنوان:

**پرتال سامانه‌های سازمانی شرکت صنایع غذایی بیدستان**

استفاده می‌شود و کاربران شبکه داخلی باید بتوانند از طریق آن به سامانه‌های اصلی شرکت دسترسی سریع داشته باشند.

صفحه نباید صرفاً مجموعه‌ای از لینک‌ها باشد و باید ظاهر یک **Enterprise Corporate Portal** واقعی را داشته باشد.

---

# محیط اجرا

- Windows Server
- IIS
- شبکه داخلی سازمان
- Domain داخلی: `amgb.local`
- رابط کاربری فارسی
- RTL
- Responsive
- سازگار با Chrome و Microsoft Edge
- بدون وابستگی به اینترنت
- بدون CDN
- بدون Google Fonts
- بدون Bootstrap CDN
- بدون Tailwind CDN
- ترجیحاً HTML5 + CSS3 + Vanilla JavaScript
- تمام CSS، JS، تصاویر، فونت‌ها و SVGها Local باشند

---

# عنوان صفحه

عنوان پیشنهادی و مورد تأیید:

**پرتال سامانه‌های سازمانی | شرکت صنایع غذایی بیدستان**

عنوان اصلی داخل صفحه:

**پرتال سامانه‌های سازمانی**

زیرعنوان:

**شرکت صنایع غذایی بیدستان**

متن Hero پیشنهادی:

**دسترسی سریع به سامانه‌ها و خدمات الکترونیکی سازمان**

---

# هویت بصری

رنگ‌بندی نهایی:

- سبز بیدستان به‌عنوان Primary Color
- سفید
- خاکستری روشن
- خاکستری تیره
- استفاده محدود از رنگ برند هر نرم‌افزار در کارت مربوط به همان سرویس

سبک طراحی:

- Enterprise
- Corporate
- Modern
- Minimal
- Clean
- Premium
- رسمی
- مناسب شبکه داخلی سازمان

از طراحی‌های زیر استفاده نشود:

- Gaming Style
- Neon
- انیمیشن‌های اغراق‌آمیز
- Gradientهای شدید
- Shadowهای سنگین

---

# فونت

فونت اصلی سایت:

**Shabnam**

فایل‌های فونت توسط کاربر ارائه شده‌اند.

وزن‌های موجود:

```text
Shabnam.ttf
Shabnam.woff
Shabnam.woff2

Shabnam-Thin.ttf
Shabnam-Thin.woff
Shabnam-Thin.woff2
Shabnam-Thin.eot

Shabnam-Light.ttf
Shabnam-Light.woff
Shabnam-Light.woff2
Shabnam-Light.eot

Shabnam-Medium.ttf
Shabnam-Medium.woff
Shabnam-Medium.woff2
Shabnam-Medium.eot

Shabnam-Bold.ttf
Shabnam-Bold.woff
Shabnam-Bold.woff2
Shabnam-Bold.eot
```

مسیر پیشنهادی:

```text
/assets/fonts/
```

اولویت بارگذاری فونت:

1. WOFF2
2. WOFF
3. TTF

نمونه CSS:

```css
@font-face {
    font-family: "Shabnam";
    src:
        url("../fonts/Shabnam.woff2") format("woff2"),
        url("../fonts/Shabnam.woff") format("woff"),
        url("../fonts/Shabnam.ttf") format("truetype");
    font-weight: 400;
    font-style: normal;
    font-display: swap;
}

@font-face {
    font-family: "Shabnam";
    src:
        url("../fonts/Shabnam-Medium.woff2") format("woff2"),
        url("../fonts/Shabnam-Medium.woff") format("woff"),
        url("../fonts/Shabnam-Medium.ttf") format("truetype");
    font-weight: 500;
    font-style: normal;
    font-display: swap;
}

@font-face {
    font-family: "Shabnam";
    src:
        url("../fonts/Shabnam-Bold.woff2") format("woff2"),
        url("../fonts/Shabnam-Bold.woff") format("woff"),
        url("../fonts/Shabnam-Bold.ttf") format("truetype");
    font-weight: 700;
    font-style: normal;
    font-display: swap;
}

html,
body,
button,
input,
textarea,
select {
    font-family: "Shabnam", Tahoma, Arial, sans-serif;
}
```

---

# لینک‌های نهایی سامانه‌ها

## 1. Rahkaran — راهکاران

عنوان فارسی:

**راهکاران**

توضیح:

**سامانه جامع برنامه‌ریزی منابع سازمان**

URL:

```text
http://rahkaran.amgb.local:8008
```

لوگوی اختصاصی راهکاران در اختیار پروژه قرار گرفته است.

---

## 2. PWkara — نرم‌افزار جامع حضور و غیاب کارا

عنوان فارسی:

**حضور و غیاب کارا**

URL:

```text
http://pwkara.amgb.local:8091
```

لوگوی PWkara در اختیار پروژه قرار گرفته است.

---

## 3. Farzin — نرم‌افزار فرزین

عنوان فارسی:

**اتوماسیون اداری فرزین**

URL:

```text
http://farzin.amgb.local:8080
```

لوگوی Farzin در اختیار پروژه قرار گرفته است.

---

## 4. شماره تماس‌های سازمانی

عنوان:

**شماره تماس‌های سازمانی**

نام انگلیسی:

**Address Book**

URL نهایی و صحیح:

```text
http://dc.amgb.local/tel.html
```

برای این سرویس از SVG اختصاصی مرتبط با Phone / Contacts استفاده شود.

---

## 5. تقویم سازمانی

عنوان:

**تقویم سازمانی**

نام انگلیسی:

**Calendar**

URL نهایی و صحیح:

```text
http://dc.amgb.local/calender.html
```

توجه:

نام فایل فعلاً `calender.html` است و عمداً مطابق URL موجود استفاده می‌شود.

برای این سرویس از SVG اختصاصی Calendar استفاده شود.

---

## 6. سامانه دفاتر الکترونیک

عنوان:

**سامانه دفاتر الکترونیک**

URL:

```text
http://rahkaran.amgb.local:50071
```

برای این سرویس از SVG اختصاصی هماهنگ با رنگ‌بندی اصلی Portal استفاده شود.

---

# نحوه باز شدن لینک‌ها

همه لینک‌های سامانه‌ها باید در **Tab جدید** باز شوند.

نمونه:

```html
target="_blank"
rel="noopener noreferrer"
```

Landing Page اصلی باید باز باقی بماند.

---

# لوگوها و Assetهای دریافت‌شده

لوگوهای موجود:

```text
لوگوی سازمان - شرکت صنایع غذایی بیدستان
لوگو Rahkaran
لوگوی PWkara
لوگو Farzin
```

نام فایل‌ها در پروژه بهتر است انگلیسی و ساده شود:

```text
/assets/images/bidestan-logo.jpg
/assets/images/rahkaran-logo.jpg
/assets/images/pwkara-logo.png
/assets/images/farzin-logo.png
```

---

# ساختار پیشنهادی پروژه

```text
/
├── index.html
├── README.md
│
└── assets/
    ├── css/
    │   └── style.css
    │
    ├── js/
    │   └── app.js
    │
    ├── images/
    │   ├── bidestan-logo.jpg
    │   ├── rahkaran-logo.jpg
    │   ├── pwkara-logo.png
    │   └── farzin-logo.png
    │
    ├── fonts/
    │   ├── Shabnam.woff2
    │   ├── Shabnam.woff
    │   ├── Shabnam.ttf
    │   ├── Shabnam-Light.woff2
    │   ├── Shabnam-Medium.woff2
    │   ├── Shabnam-Bold.woff2
    │   └── ...
    │
    └── icons/
        ├── phone.svg
        ├── calendar.svg
        ├── electronic-office.svg
        ├── help.svg
        ├── ticket.svg
        └── download.svg
```

---

# معماری پیشنهادی برای سامانه‌ها

به دلیل اینکه در آینده لینک‌ها و سامانه‌های بیشتری اضافه خواهند شد، کارت‌های سرویس‌ها نباید Hard-code پراکنده در HTML باشند.

پیشنهاد:

تعریف سرویس‌ها در آرایه JavaScript:

```javascript
const services = [
    {
        id: "rahkaran",
        title: "راهکاران",
        subtitle: "Rahkaran",
        description: "سامانه جامع برنامه‌ریزی منابع سازمان",
        url: "http://rahkaran.amgb.local:8008",
        logo: "assets/images/rahkaran-logo.jpg",
        type: "image"
    },
    {
        id: "pwkara",
        title: "حضور و غیاب کارا",
        subtitle: "PWkara",
        description: "نرم‌افزار جامع حضور و غیاب",
        url: "http://pwkara.amgb.local:8091",
        logo: "assets/images/pwkara-logo.png",
        type: "image"
    },
    {
        id: "farzin",
        title: "اتوماسیون اداری فرزین",
        subtitle: "Farzin",
        description: "سامانه مکاتبات و اتوماسیون اداری",
        url: "http://farzin.amgb.local:8080",
        logo: "assets/images/farzin-logo.png",
        type: "image"
    },
    {
        id: "address-book",
        title: "شماره تماس‌های سازمانی",
        subtitle: "Address Book",
        url: "http://dc.amgb.local/tel.html",
        icon: "phone",
        type: "svg"
    },
    {
        id: "calendar",
        title: "تقویم سازمانی",
        subtitle: "Calendar",
        url: "http://dc.amgb.local/calender.html",
        icon: "calendar",
        type: "svg"
    },
    {
        id: "electronic-office",
        title: "سامانه دفاتر الکترونیک",
        subtitle: "Electronic Office",
        url: "http://rahkaran.amgb.local:50071",
        icon: "electronic-office",
        type: "svg"
    }
];
```

هدف این است که اضافه‌شدن سرویس بعدی فقط با افزودن یک Object جدید انجام شود.

---

# Header

Header شامل:

- لوگوی بیدستان
- نام شرکت
- عنوان Portal
- ساعت زنده
- تاریخ شمسی

Windows / Domain Username نیاز نیست نمایش داده شود.

---

# Hero Section

Hero باید:

- کوتاه
- رسمی
- کم‌ارتفاع
- Responsive
- بدون اشغال بیش از حد فضای صفحه

باشد.

متن پیشنهادی:

```text
دسترسی سریع به سامانه‌ها و خدمات الکترونیکی سازمان
```

---

# Application Launcher

هسته اصلی صفحه باید Grid کارت‌های سامانه‌ها باشد.

هر کارت شامل:

- Logo یا SVG
- نام فارسی
- نام انگلیسی
- توضیح کوتاه
- دکمه ورود
- Hover State
- Focus State
- Animation ملایم
- Active Feedback
- Accessibility مناسب

---

# رفتار کارت‌ها

Hover پیشنهادی:

```text
Translate Y حدود 4 تا 6 پیکسل
Shadow ظریف
Border Highlight
Micro Animation روی Arrow یا Icon
```

Transition:

```css
transition: transform .25s ease,
            box-shadow .25s ease,
            border-color .25s ease;
```

---

# انیمیشن‌ها

انیمیشن‌های مورد تأیید:

- Fade In
- Slide Up
- Staggered Card Animation
- Hover Elevation
- Micro Interaction
- Smooth Transition

ترجیحاً با CSS اجرا شوند.

JavaScript فقط برای موارد ضروری:

- ساعت
- تاریخ
- Dynamic Rendering
- تعاملات UI

---

# Responsive Design

## Desktop

Grid چندستونه، ترجیحاً:

```text
3 کارت در هر ردیف
```

یا در صفحه‌های بزرگ:

```text
3 یا 4 ستون
```

## Tablet

```text
2 ستون
```

## Mobile

```text
1 ستون
```

کارت‌ها باید Touch Friendly باشند.

---

# بخش خدمات فناوری اطلاعات

این بخش برای توسعه آینده از ابتدا در Layout لحاظ شود.

موارد:

## اطلاعیه‌های IT

نمونه موضوعات:

- قطعی برنامه‌ریزی‌شده
- تغییرات سامانه‌ها
- اطلاعیه امنیتی
- بروزرسانی سرویس‌ها

در نسخه فعلی می‌تواند Placeholder باشد.

---

## ثبت تیکت

کارت:

**ثبت درخواست پشتیبانی فناوری اطلاعات**

URL هنوز مشخص نشده است.

تا زمان مشخص‌شدن URL:

- Disabled
- یا نمایش «به‌زودی»

---

## دانلود نرم‌افزارها

کارت:

**دانلود نرم‌افزارهای مورد نیاز کاربران**

URL هنوز مشخص نشده است.

---

## راهنمای کاربران

کارت:

**راهنمای سامانه‌ها و خدمات فناوری اطلاعات**

URL هنوز مشخص نشده است.

---

## تماس با IT

بخش آماده برای درج:

- شماره داخلی Service Desk
- ایمیل IT
- ساعات پاسخگویی

اطلاعات دقیق هنوز تعیین نشده است.

---

# Search

در حال حاضر قابلیت جستجوی سامانه‌ها نیاز نیست.

ساختار باید امکان اضافه‌شدن Search در آینده را داشته باشد.

---

# Footer

Footer شامل:

```text
شرکت صنایع غذایی بیدستان
واحد فناوری اطلاعات
```

شعار مورد تأیید:

**فناوری پایدار، اطلاعات امن، کسب‌وکار پیوسته**

نمونه:

```text
© شرکت صنایع غذایی بیدستان | واحد فناوری اطلاعات
فناوری پایدار، اطلاعات امن، کسب‌وکار پیوسته
```

---

# اصول امنیتی

- Credential داخل HTML یا JavaScript ذخیره نشود.
- Password داخل پروژه قرار نگیرد.
- هیچ API Key در Front-End قرار نگیرد.
- از CDN استفاده نشود.
- تمام لینک‌ها و Assets داخلی باشند.
- برای لینک‌های `target="_blank"` از `rel="noopener noreferrer"` استفاده شود.
- Inline Event Handler تا حد امکان استفاده نشود.
- `eval()` استفاده نشود.

---

# Accessibility

حداقل موارد زیر رعایت شوند:

- Semantic HTML
- `alt` برای تصاویر
- `aria-label` برای Icon Buttonها
- Focus State واضح
- Keyboard Navigation
- Contrast مناسب
- Touch Target مناسب Mobile
- `prefers-reduced-motion`

نمونه:

```css
@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}
```

---

# IIS

پروژه باید با Copy مستقیم داخل IIS قابل اجرا باشد.

پیشنهاد Application Pool:

```text
No Managed Code
```

برای فایل Static HTML نیاز به ASP.NET نیست.

در صورت مشکل MIME Type فونت‌ها:

```text
.woff2    font/woff2
.woff     font/woff
.ttf      font/ttf
.svg      image/svg+xml
```

---

# خروجی‌های مورد نیاز

دو نسخه باید نگهداری شوند.

## نسخه استاندارد توسعه

```text
index.html
assets/css/style.css
assets/js/app.js
assets/images/*
assets/fonts/*
assets/icons/*
```

این نسخه برای توسعه در VS Code مبنا باشد.

---

## نسخه Single File

یک نسخه مستقل:

```text
index-standalone.html
```

که CSS و JavaScript داخل HTML باشد.

این نسخه برای Deployment سریع یا تست مناسب است.

نسخه استاندارد Multi-file همچنان نسخه اصلی توسعه باشد.

---

# وضعیت فعلی پروژه

تا این مرحله موارد زیر تصمیم‌گیری و اعمال شده‌اند:

- طراحی Portal سازمانی
- رنگ سبز بیدستان + سفید + خاکستری
- RTL
- Responsive
- Local Assets
- عدم استفاده از CDN
- لینک‌ها در Tab جدید
- استفاده از Shabnam
- لوگوی بیدستان
- لوگوی Rahkaran
- لوگوی PWkara
- لوگوی Farzin
- SVG برای Address Book
- SVG برای Calendar
- SVG برای دفاتر الکترونیک
- تاریخ شمسی
- ساعت زنده
- Footer سازمانی
- شعار IT
- ساختار توسعه‌پذیر برای اضافه‌کردن سامانه‌ها

---

# آدرس‌های نهایی و معتبر فعلی

```text
Rahkaran
http://rahkaran.amgb.local:8008

PWkara
http://pwkara.amgb.local:8091

Farzin
http://farzin.amgb.local:8080

شماره تماس‌های سازمانی
http://dc.amgb.local/tel.html

تقویم سازمانی
http://dc.amgb.local/calender.html

سامانه دفاتر الکترونیک
http://rahkaran.amgb.local:50071
```

---

# نکته مهم برای ادامه توسعه در VS Code

نسخه Multi-file مبنای اصلی ادامه پروژه باشد.

اولویت توسعه:

1. حفظ هویت بصری فعلی
2. عدم وابستگی اینترنتی
3. رعایت Responsive
4. حفظ فونت Shabnam
5. عدم تغییر URLهای تأییدشده
6. حفظ بازشدن لینک‌ها در Tab جدید
7. نگهداری سرویس‌ها در ساختار Data-driven
8. امکان افزودن سامانه جدید بدون بازطراحی Layout
9. عدم Hard-code غیرضروری
10. حفظ سازگاری IIS / Chrome / Edge

---

# پرامپت آماده برای ادامه کار در Codex / VS Code

این فایل `Index.md` مرجع اصلی پروژه Landing Page شرکت صنایع غذایی بیدستان است.

پروژه موجود را بررسی کن و بدون تغییر در الزامات و URLهای تأییدشده، توسعه را ادامه بده.

نسخه Multi-file مبنای اصلی باشد.

الزامات اصلی:

- HTML5 + CSS3 + Vanilla JavaScript
- RTL
- Responsive
- Shabnam Local Font
- بدون CDN و اینترنت
- قابل استقرار مستقیم روی IIS
- Enterprise Corporate UI
- رنگ سبز بیدستان + سفید + خاکستری
- لینک‌ها در Tab جدید
- ساختار سرویس‌ها Data-driven باشد
- Assetها Local باشند
- Accessibility رعایت شود
- Chrome و Edge پشتیبانی شوند

قبل از هر تغییر، ساختار موجود پروژه را بررسی کن و از حذف یا بازنویسی بی‌دلیل بخش‌های سالم خودداری کن.
