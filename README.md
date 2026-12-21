# استودیو خورشید — Khorshid Studio

سایت چندصفحه‌ایِ استودیوی عکاسی هنری، آمادهٔ انتشار روی GitHub Pages.
چهار زبان (فارسی RTL / English / Русский / Français)، نمایشگاه آنلاین با موسیقی زنده،
تالار گفت‌وگوی محلی، مجله، آموزشِ ویدئویی و شناسنامهٔ آثار.

## اجرا
پارتیال‌ها با `fetch` اینکلود می‌شوند؛ پس سایت باید روی HTTP باز شود (نه `file://`):
- GitHub Pages: فایل‌ها را در ریشهٔ ریپو بگذارید → Settings → Pages → branch `main` / root.
- پیش‌نمایش محلی: `python -m http.server 8000` و سپس `http://localhost:8000`.

## ساختار
- `partials/` — نوار، فوتر، منو، اورلی‌ها (یک‌بار نوشته، همه‌جا اینکلود).
- `assets/css/` — tokens (پالت/تایپوگرافی) → layout → components → pages.
- `assets/js/core/` — وضعیت، فرمت، i18n، روتر، اینکلود، اورلی‌ها.
- `assets/js/i18n/` — یک فایل per زبان؛ افزودن زبان = یک فایل + یک ردیف در `LANGS`.
- `assets/js/data/` — دادهٔ آثار/نمایشگاه/مقاله‌ها/تالار (جدا از منطق).
- `assets/js/art/` — تولید تصویرهای هنری و درسِ شش‌گام.
- `assets/js/audio/` — موتور موسیقیِ زندهٔ نمایشگاه (Web Audio).
- `assets/js/components/` — اجزای مشترکِ UI با API مشخص.
- `assets/js/pages/` — هر صفحه یک ماژول با `render/mount/title`.

## ویرایش صاحب سایت
- تاریخ نمایشگاه‌ها: `assets/js/core/config.js` → `exhibitions` (start/end).
- پیوندهای بیرونی و ایمیل: `assets/js/core/config.js` → `links`.
- افزودن اثر: آیتم در `assets/js/data/works.js` + متن‌ها در هر چهار فایل `i18n`.
- جایگزینی عکس واقعی: در `art/generators.js` تابع `artURL` را به آدرس فایل‌های خود برگردانید.