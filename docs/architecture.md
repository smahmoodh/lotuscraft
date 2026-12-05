# معماری

## نمای کلی

| ویژگی | وضعیت |
|---|---|
| نوع | سایت استاتیک چندصفحه‌ای (MPA) |
| فناوری | HTML5، CSS3، JavaScript خالص (حدود ۲ کیلوبایت) |
| Build | ندارد؛ فایل‌ها همان‌طور که هستند سرو می‌شوند |
| بک‌اند / API / دیتابیس | ندارد |
| فرم، سبد خرید، پرداخت | ندارد؛ سفارش از طریق دایرکت اینستاگرام |
| سرویس‌های بیرونی | Google Tag Manager (هر چهار صفحه)، لینک به اینستاگرام |

## صفحات

| آدرس | فایل | کاربرد | داده ساختاریافته (JSON-LD) |
|---|---|---|---|
| `/` | `index.html` | معرفی، دسته‌ها، گالری، درباره هنرمند، روش سفارش، فید اینستاگرام، FAQ | `ArtGallery`، `Person` |
| `/resin-jewelry/` | `resin-jewelry/index.html` | گوشواره، گردنبند، ماه تولد، نگهداری، FAQ | `CollectionPage`، `BreadcrumbList`، `FAQPage` |
| `/resin-art/` | `resin-art/index.html` | تابلوهای رزینی و آبستره | `CollectionPage`، `BreadcrumbList` |
| `/resin-accessories/` | `resin-accessories/index.html` | جاکلیدی، بوکمارک، قاب گوشی | `CollectionPage`، `BreadcrumbList` |

سه صفحه داخلی از یک قالب مشترک استفاده می‌کنند (`inner-hero` + `content-copy` + دسته‌های دیگر). این قالب در فایل جداگانه نیست و در هر صفحه کپی شده است؛ پس تغییر در هدر، منو یا فوتر باید در هر چهار فایل اعمال شود.

## ساختار هر صفحه

1. `<head>`: charset، viewport، title، description، canonical، theme-color، Open Graph، favicon، preload فونت، لینک CSS، JSON-LD
2. لینک «پرش به محتوا» (`.skip`)
3. `header.main-header` (لوگو، منو، دکمه سفارش از دایرکت)
4. `main#main` شامل بخش‌های صفحه
5. `footer`
6. `script.js` با `defer`

## استراتژی بارگذاری

### صفحه اصلی
- **Critical CSS** (هدر و Hero و فونت‌ها) به‌صورت inline داخل `<style data-critical>`
- `main.css` با `rel="preload" as="style"` دریافت می‌شود و پس از دانلود (`onload`) به stylesheet تبدیل می‌شود. برای حالت بدون JS تگ `<noscript>` دارد.
- فونت `Vazirmatn-Regular.woff2` با preload
- تصویر Hero: `loading="eager"`، `fetchpriority="high"` و `srcset` (۳۲۰ و ۵۴۰)
- تصاویر گالری و فید اینستاگرام: `loading="lazy"`
- `script.js` با `defer`؛ GTM با `async`

### صفحات داخلی
- `main.css` به‌صورت stylesheet معمولی (render-blocking) و بدون Critical CSS
- فقط preload فونت Regular
- GTM در این صفحات بارگذاری نمی‌شود (به [seo-and-analytics.md](seo-and-analytics.md) نگاه کنید)

## تصاویر

- فرمت اصلی: **WebP**. نسخه `.jpg` هر تصویر نیز در رپو نگه داشته شده است.
- نسخه کوچک با پسوند `-320` (و در بعضی تصاویر `-360` یا `-640`) برای `srcset`
- تصاویر گالری و Hero عمودی هستند (۵۴۰×۹۶۰) و با `aspect-ratio: 4/5` و `object-fit: cover` کراپ می‌شوند. استثنا: «گل ایرانی» با ابعاد ۷۲۰×۹۰۰.
- اگر تصویری بارگذاری نشود، `onerror` آن را با `assets/img/favicon/android-chrome-512x512.png` جایگزین می‌کند.
- تصاویر پست‌های اینستاگرام به‌صورت محلی با نام اصلی CDN (`..._n.webp`) ذخیره شده‌اند.
- `assets/img/favicon/` شامل favicon و `site.webmanifest` است.

## فونت

Vazirmatn به‌صورت self-hosted در `assets/fonts/webfonts/` با `font-display: swap`. در Critical CSS فقط وزن‌های ۴۰۰، ۷۰۰ و ۸۰۰ تعریف شده‌اند و `main.css` وزن‌های ۳۰۰ تا ۸۰۰ را تعریف می‌کند. فال‌بک: `Tahoma, sans-serif`.

## فایل‌های ریشه

| فایل | نقش |
|---|---|
| `_headers` | هدرهای امنیتی و کش (اعمال‌شده توسط Cloudflare Workers) |
| `robots.txt` | اجازه کامل خزش + آدرس sitemap |
| `sitemap.xml` | چهار URL با `lastmod` دستی |
| `.gitignore` | `.kiro`، `/assets/media` و `*.zip` |
