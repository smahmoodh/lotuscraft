# سئو و آنالیتیکس

## متا تگ‌ها

هر صفحه دارای title و description یکتا، canonical مطلق روی lotuscraft.ir، theme-color برابر #efaaaa و Open Graph شامل og:type، og:locale، og:url، og:title، og:description و og:image است.

صفحات داخلی robots با مقدار index,follow,max-image-preview:large و og:site_name دارند.

| صفحه | تصویر OG |
|---|---|
| صفحه اصلی، تابلوهای رزینی و اکسسوری | resin-galaxy-art.webp |
| زیورآلات رزینی | resin-floral-earrings.webp |

تگ‌های twitter:* و ابعاد تصویر OG در مستندات فعلی تعریف نشده‌اند.

## داده ساختاریافته (JSON-LD)

- صفحه اصلی: ArtGallery شامل نام، آدرس اصفهان، founder و sameAs اینستاگرام؛ به‌علاوه Person برای نیلوفر حسینی با عنوان هنرمند رزین و نقاش
- صفحات دسته: CollectionPage و BreadcrumbList
- صفحه زیورآلات: موارد بالا به‌علاوه FAQPage

متن FAQPage باید با عناصر details قابل مشاهده در صفحه یکسان باشد. در نسخه‌ای که مستندات بر اساس آن تهیه شده، صفحه زیورآلات چهار پرسش قابل مشاهده و JSON-LD شامل سه پرسش دارد؛ این مورد در known-issues ثبت شده است.

## Sitemap و robots

- sitemap.xml شامل چهار URL است.
- اولویت صفحه اصلی 1.0 و صفحات دسته 0.8 است.
- changefreq برابر monthly است.
- lastmod به‌صورت دستی نگهداری می‌شود و در نسخه مستندشده 2026-11-09 بوده است؛ پس از تغییر محتوا باید به‌روز شود.
- robots.txt خزش را مجاز می‌کند و آدرس sitemap را معرفی می‌کند.

## Google Tag Manager

- شناسه کانتینر: GTM-K5TNKCLP
- اسنیپت استاندارد GTM با شناسه GTM-K5TNKCLP در هر چهار صفحه بارگذاری می‌شود و dataLayer پیش از دریافت اسکریپت مقداردهی اولیه می‌شود.
- noscript iframe نیز برای حالت غیرفعال بودن JavaScript اضافه شده است.
- ثبت page_view و سایر رویدادها به پیکربندی تگ‌ها و Triggerها در پنل GTM وابسته است؛ پس از انتشار با Preview بررسی شود.
- دامنه‌های GTM و Google Analytics در CSP فایل _headers مجاز شده‌اند.
