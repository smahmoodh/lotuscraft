# امنیت و کش

هدرهای امنیتی و سیاست کش در فایل _headers تعریف شده‌اند. سایت روی Cloudflare Workers با Static Assets اجرا می‌شود و این فایل برای پاسخ فایل‌های استاتیک اعمال می‌شود. در صورت تغییر میزبان باید معادل این تنظیمات در میزبان جدید تعریف شود.

## هدرهای امنیتی

| هدر | مقدار یا هدف |
|---|---|
| Content-Security-Policy | سیاست منابع مجاز |
| X-Frame-Options | DENY |
| X-Content-Type-Options | nosniff |
| Referrer-Policy | strict-origin-when-cross-origin |
| Permissions-Policy | غیرفعال‌سازی قابلیت‌هایی مانند camera، microphone، geolocation، usb و موارد مشابه |

## Content Security Policy

| دایرکتیو | مقدار یا توضیح |
|---|---|
| default-src | 'self' |
| base-uri و form-action | 'self' |
| object-src | 'none' |
| frame-ancestors | 'none' |
| script-src | 'self'، 'unsafe-inline' و googletagmanager.com |
| script-src-attr | 'unsafe-inline' برای onload و onerror |
| style-src | 'self' و 'unsafe-inline' برای Critical CSS و styleهای درون‌خطی |
| img-src | 'self'، data:، blob: و دامنه‌های GA/GTM |
| font-src | 'self' و data: |
| connect-src | 'self' به‌علاوه GTM و Google Analytics |
| frame-src | https://www.googletagmanager.com |
| upgrade-insecure-requests | فعال؛ سایت باید با HTTPS ارائه شود |

اگر Embed اینستاگرام دوباره فعال شود، باید دامنه www.instagram.com و CDNهای تصاویر آن در script-src، frame-src و img-src مجاز شوند.

## سیاست کش

| الگو | Cache-Control |
|---|---|
| /assets/* | public, max-age=31536000, immutable |
| /*.html | public, max-age=3600, must-revalidate |

## نکات مهم کش

1. نام فایل‌ها hash ندارند. با کش یک‌ساله و immutable، تغییر محتوای فایل بدون تغییر URL ممکن است نسخه جدید را به کاربران قدیمی نرساند.
2. پس از تغییر main.css یا script.js، پارامتر ?ver= باید در هر چهار صفحه به‌صورت یکسان افزایش یابد.
3. برای تصویر جدید از نام فایل جدید استفاده کنید و فایل قبلی را overwrite نکنید.
4. الگوی /*.html ممکن است مسیرهای پوشه‌ای مانند / و /resin-art/ را پوشش ندهد؛ هدرهای واقعی این URLها باید روی میزبان بررسی شوند.
