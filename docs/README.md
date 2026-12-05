# LotusCraft — لوتوس پینت آرت

مستندات فنی وب‌سایت معرفی و نمونه‌کار لوتوس پینت آرت.

- وب‌سایت: https://lotuscraft.ir/
- اینستاگرام: https://www.instagram.com/lotus.paintart/
- زبان و جهت: فارسی، راست‌به‌چپ

## ماهیت پروژه

سایت استاتیک چندصفحه‌ای با HTML5، CSS3 و JavaScript خالص است؛ بدون فریم‌ورک، مرحله build، بک‌اند، API، دیتابیس، سبد خرید یا پرداخت. سفارش از طریق دایرکت اینستاگرام انجام می‌شود.

## ساختار اصلی

- index.html: صفحه اصلی
- resin-jewelry/index.html: زیورآلات رزینی
- resin-art/index.html: تابلوهای رزینی
- resin-accessories/index.html: اکسسوری و هدیه
- assets/css/main.css: استایل اصلی
- assets/js/script.js: رفتارهای تعاملی
- assets/fonts/webfonts/: فونت Vazirmatn
- assets/img/: تصاویر و favicon
- _headers: هدرهای امنیتی و کش
- robots.txt و sitemap.xml: تنظیمات خزش و نقشه سایت
- PERFORMANCE-NOTES.md: یادداشت‌های عملکرد

## اجرای محلی

پروژه مرحله build ندارد. ریشه پروژه را با وب‌سرور ساده اجرا کنید:

```bash
python3 -m http.server 8000
```

سپس http://localhost:8000 را باز کنید. فایل _headers فقط روی میزبان‌های پشتیبانی‌کننده، از جمله Cloudflare، اعمال می‌شود.

## مستندات

- [معماری](architecture.md)
- [راهنمای Frontend](frontend.md)
- [سئو و آنالیتیکس](seo-and-analytics.md)
- [امنیت و کش](security-and-caching.md)
- [راهنمای محتوا](content-guide.md)
- [استقرار](deployment.md)
- [مشکلات و بدهی‌های فنی](known-issues.md)
- [یادداشت‌های عملکرد](../PERFORMANCE-NOTES.md)
