# راهنمای Frontend

استایل‌های اصلی در assets/css/main.css قرار دارند. صفحه اصلی علاوه بر آن، Critical CSS درون‌خطی دارد که بخشی از توکن‌ها و استایل‌های هدر و Hero را تکرار می‌کند.

## توکن‌های طراحی

| متغیر | مقدار | کاربرد |
|---|---|---|
| --brand | #efaaaa | رز اصلی برند و عناصر تزئینی |
| --brand-deep | #a8475b | متن برند، دکمه‌ها و focus |
| --blush | #fdf3f2 | پس‌زمینه روشن و بخش‌های tint |
| --sand | #fbe9e4 | پس‌زمینه کارت‌ها |
| --ink | #2a2226 | متن اصلی و فوتر |
| --ink-soft | #6a5d62 | متن ثانویه |
| --line | #f1d9d9 | خطوط و border |
| --r | 22px | شعاع گوشه کارت‌ها |

رنگ hover دکمه (#8f3a4d) و گرادیان CTA (#7d3243) مستقیماً در CSS تعریف شده‌اند.

## تایپوگرافی و چیدمان

- فونت Vazirmatn با line-height برابر 1.9
- عنوان Hero با clamp(2.1rem, 5vw, 3.6rem)
- container با حداکثر عرض 1160px و padding افقی 20px
- فاصله عمودی section برابر 88px و در موبایل 64px
- scroll-padding-top برابر 90px برای هدر sticky
- breakpointها: 860px و 600px

## کامپوننت‌های CSS

| کلاس | کاربرد |
|---|---|
| .main-header | هدر sticky با backdrop-filter |
| nav و .menu-btn | منوی دسکتاپ و منوی همبرگری |
| .btn | دکمه‌های pill شکل |
| .hero و .hero-art | بخش Hero و تزئینات آن |
| .section و .head | بخش‌ها و عنوان بخش |
| .cats و .cat | کارت‌های دسته‌بندی |
| .gallery-grid و .gallery-item | گالری تصاویر |
| .reveal و .reveal.in | نمایش تدریجی گالری هنگام اسکرول |
| .about و .about-card | بخش معرفی هنرمند |
| .steps | مراحل سفارش |
| .ig-wrap و .ig-track و .ig-slide | اسلایدر پست‌های اینستاگرام |
| .faq و details | سوالات متداول |
| .cta | بنر فراخوان نهایی |
| footer و .foot-links | فوتر |
| .inner-hero و .content-copy و .inner-gallery | قالب صفحات داخلی |

کلاس‌های .social-grid، .social-card و .social-follow تعریف شده‌اند اما در صفحات بررسی‌شده استفاده نشده‌اند. انتهای main.css شامل کلاس‌های شبیه‌ساز Embed اینستاگرام و sprite مربوط به آن است.

## راست‌به‌چپ

- dir="rtl" روی html و direction: rtl روی body
- برای فاصله‌ها از ویژگی‌های منطقی CSS استفاده شده است.
- .site-id و .ig-track عمداً LTR هستند.
- در موبایل، .header-inner با row-reverse چیده می‌شود.

## JavaScript

assets/js/script.js پس از DOMContentLoaded سه رفتار فعال دارد:

1. منوی موبایل: کلاس open روی nav تغییر می‌کند و aria-expanded به‌روز می‌شود؛ کلیک روی لینک منو آن را می‌بندد.
2. گالری: IntersectionObserver با threshold برابر 0.1 کلاس in را به عناصر reveal اضافه می‌کند و مشاهده هر عنصر را متوقف می‌کند.
3. اسلایدر اینستاگرام: تابع window.moveSlide(dir) با scrollBy به اندازه عرض اسلاید به‌علاوه gap حرکت می‌کند. در موبایل اسکرول لمسی استفاده می‌شود.

فید اینستاگرام در نسخه فعلی استاتیک است و از تصاویر محلی و لینک مستقیم به پست‌ها استفاده می‌کند؛ اسکریپت Embed خارجی یا فایل embed.js بارگذاری نمی‌شود.

## دسترس‌پذیری

- لینک پرش به محتوا و main با tabindex="-1"
- aria-label برای لوگو، منو و دکمه‌های اسلایدر
- aria-current="page" برای صفحه فعال
- focus-visible با outline برند
- aria-hidden="true" برای ایموجی‌های تزئینی
- پشتیبانی از prefers-reduced-motion
- alt فارسی برای تصاویر محتوایی
