<div dir="rtl">

# 📡 دانشنامهٔ فناوری NFC

<div align="center">

![NFC](https://img.shields.io/badge/NFC-%D8%AF%D8%A7%D9%86%D8%B4%D9%86%D8%A7%D9%85%D9%87%DB%8C%20%D8%AC%D8%A7%D9%85%D8%B9-22d3ee?style=for-the-badge)
![Live](https://img.shields.io/badge/GitHub%20Pages-%D8%A2%D9%86%D9%84%D8%A7%DB%8C%D9%86-8b5cf6?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js%2016-black?style=for-the-badge&logo=next.js)
![Tailwind](https://img.shields.io/badge/Tailwind%204-38bdf8?style=for-the-badge&logo=tailwindcss)

**وب‌سایت تعاملی و آموزشی فناوری ارتباط میدان نزدیک (NFC) — ۲۰ فصل جامع با ۲۱ تصویر اختصاصی**

[🚀 مشاهدهٔ سایت زنده](https://amiralisite.github.io/nfc-guide/) · [📥 دانلود PDF (۲۴ صفحه)](https://amiralisite.github.io/nfc-guide/downloads/NFC-AmirAli-Mohammadi.pdf) · [📊 دانلود پاورپوینت (۲۳ اسلاید)](https://amiralisite.github.io/nfc-guide/downloads/NFC-AmirAli-Mohammadi.pptx)

</div>

---

## ✨ امکانات

| قابلیت | توضیح |
|---|---|
| 🔐 **سیستم ورود اختصاصی** | محافظت‌شده با هش SHA-256؛ فقط دارندهٔ حساب به محتوا دسترسی دارد |
| 📚 **۲۰ فصل تخصصی** | از فیزیک القای الکترومغناطیسی تا پرداخت بی‌تماس و آیندهٔ NFC |
| 🖼️ **۲۱ تصویر اختصاصی AI** | تولیدشده با کیفیت بالا در فرمت WebP — بارگذاری سریع بدون نیاز به فیلترشکن |
| 📄 **دانلود PDF** | سند ۲۴ صفحه‌ای آمادهٔ چاپ و ارائه با صفحه‌آرایی حرفه‌ای |
| 📊 **دانلود پاورپوینت** | ارائهٔ ۲۳ اسلایدی راست‌چین با فونت Tahoma سازگار با ویندوز |
| 📱 **کاملاً واکنش‌گرا** | طراحی RTL فارسی با فونت Vazirmatn و تم نئونی تیره |
| ⌨️ **ناوبری هوشمند** | پیمایش با کیبورد، ذخیرهٔ پیشرفت مطالعه و نوار پیشرفت |
| ⚡ **استاتیک و سریع** | خروجی Next.js Static Export — میزبانی رایگان روی GitHub Pages |

## 🖼️ پیش‌نمایش

| صفحهٔ ورود | صفحهٔ اصلی | فصل‌های آموزشی |
|:---:|:---:|:---:|
| ![Login](docs/screenshots/login.png) | ![Hero](docs/screenshots/hero.png) | ![Section](docs/screenshots/section.png) |

## 📚 سرفصل‌ها (۲۰ فصل)

`۰۱` NFC چیست؟ · `۰۲` تاریخچه · `۰۳` فناوری RFID · `۰۴` مشخصات فنی · `۰۵` استانداردها · `۰۶` حالت‌های کاری · `۰۷` آناتومی تگ · `۰۸` انواع تگ‌ها · `۰۹` قالب NDEF · `۱۰` خواندن و نوشتن · `۱۱` امنیت · `۱۲` حملات و مقابله · `۱۳` پرداخت الکترونیکی · `۱۴` حمل‌ونقل هوشمند · `۱۵` شناسایی هویت · `۱۶` خانه هوشمند · `۱۷` سلامت و درمان · `۱۸` بازاریابی · `۱۹` مقایسه با سایر فناوری‌ها · `۲۰` آیندهٔ NFC

## 🛠️ اجرای محلی

```bash
# نصب وابستگی‌ها
npm install

# اجرای سرور توسعه
npm run dev

# ساخت نسخهٔ استاتیک برای GitHub Pages
NEXT_PUBLIC_BASE_PATH=/nfc-guide npm run build
```

ساختار پروژه:

```
nfc-guide/
├── src/
│   ├── app/            # صفحهٔ اصلی، استایل‌ها، فونت‌ها
│   ├── components/     # Login، Shell، Hero، SectionView
│   ├── data/           # محتوای ۲۰ فصل (JSON)
│   └── lib/            # احراز هویت و ابزارها
├── public/
│   ├── img/            # ۲۱ تصویر WebP
│   └── downloads/      # فایل‌های PDF و PPTX
└── docs/screenshots/   # تصاویر README
```

</div>

---

<div dir="ltr">

## 🇬🇧 English Summary

An interactive **NFC knowledge base** website in Persian — 20 chapters covering everything from electromagnetic induction physics and ISO/IEC standards to contactless payment, security, smart transit and the future of NFC.

- **Auth-gated** client area (SHA-256 hashed credentials)
- **21 custom AI-generated images** in WebP format (fast, self-hosted, no CDN needed)
- **Downloadable PDF** (24 pages) and **PowerPoint** (23 slides, RTL-ready, Tahoma)
- Built with **Next.js 16 + React 19 + Tailwind CSS 4**, exported as a static site and hosted on **GitHub Pages**
- Fully responsive **RTL** design with the **Vazirmatn** typeface

**Author:** Amir Ali Mohammadi (امیرعلی محمدی) · 1405 / 2026 · MIT License

</div>
