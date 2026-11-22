# Daly Dev — Agency Landing Page (RTL / Arabic-First)

موقع تعريفي وترويجي احترافي وسريع لاستوديو **Daly Dev** للحلول البرمجية ومتاجر التجارة الإلكترونية في مصر.

---

## 🚀 نظرة عامة على المشروع (Overview)

- **الاتجاه واللغة:** Arabic-First مع دعم كامل لاتجاه اليمين لليسار (`dir="rtl"`).
- **الهدف التسويقي:** تحويل أصحاب الأعمال والتجار في مصر إلى استفسارات وطلبات مباشرة عبر واتساب مع رسائل مسبقة التحديد لكل قسم وباقة.
- **الهوية البصرية:** مظهر تقني داكن مستوحى من Linear و Vercel مع لمسات نيون مستوحاة من شعار Daly Dev (`#00d4ff` السماوي، `#2563eb` الأزرق، `#a855f7` البنفسجي) وأخضر واتساب الرسمي `#25D366` لأزرار التواصل.
- **العرض الأساسي:** مواقع ومتاجر فائقة السرعة متوافقة مع الموبايل، مهيأة للدفع عند الاستلام (COD) وتأكيد تحويلات InstaPay، بالإضافة إلى **دومين `.online` مجاناً لأول سنة**.

---

## 🛠 البنية التقنية (Tech Stack)

- **Framework:** Next.js (App Router, React 19)
- **Language:** TypeScript (Strict mode)
- **Styling:** Tailwind CSS v4 (Logical utilities: `ms-`, `me-`, `ps-`, `pe-`, `text-start`, `start-0`)
- **Animations:** `motion` (`motion/react`) مع مراعاة تفضيلات تقليل الحركة (`prefers-reduced-motion`)
- **Icons:** `lucide-react` مع أيقونات SVG مخصصة لمنصات التواصل
- **Fonts:** خط **IBM Plex Sans Arabic** للواجهة العربية و **Inter** للمصطلحات التقنية والكود عبر `next/font/google` (بدون روابط خطوط خارجية)
- **SEO & Social:** Open Graph ديناميكي (`opengraph-image.tsx`)، خريطة موقع (`sitemap.ts`)، ملف الفهرسة (`robots.ts`)، وبيانات منظمة Structured Data (`ProfessionalService` JSON-LD).

---

## 📂 هيكل المشروع (Project Structure)

```text
├── public/
│   ├── brand/
│   │   ├── logo.png          # شعار Daly Dev الدائري النيون
│   │   └── banner.jpg        # بانر السوشيال ميديا
│   └── projects/
│       └── <slug>.webp       # صور سابقة الأعمال (مع نظام Fallback تلقائي)
├── src/
│   ├── app/
│   │   ├── fonts.ts          # إعدادات خطوط Google Fonts (IBM Plex Arabic + Inter)
│   │   ├── globals.css       # توكنز التصميم وشبكة المنظور وتدرجات النيون
│   │   ├── icon.png          # أيقونة الموقع الفيكتورية المفضلة
│   │   ├── layout.tsx        # الـ Root Layout مع الميتاداتا و JSON-LD
│   │   ├── opengraph-image.tsx # صورة المعاينة الاجتماعية التلقائية
│   │   ├── page.tsx          # الصفحة الرئيسية وترتيب الأقسام
│   │   ├── robots.ts         # ملف توجيه عناكب البحث
│   │   └── sitemap.ts        # خريطة الموقع لمحركات البحث
│   ├── components/
│   │   ├── analytics/        # دعم GA4 و Meta Pixel الاختياري
│   │   ├── layout/           # الهيدر الزجاجي (Navbar)، الفوتر، و NavContext
│   │   ├── sections/         # أقسام الصفحة (Hero, WhyUs, Services, Portfolio, Founder, HowWeWork, Packages, Faq, FinalCta)
│   │   └── ui/               # مكونات الواجهة (BrandLogo, ProjectCardImage, FounderAvatar, FloatingWhatsApp, Icons, FadeIn)
│   ├── content/
│   │   └── site.ts           # المصدر الموحد لكافة نصوص وبيانات الموقع (Single Source of Truth)
│   └── lib/
│       ├── utils.ts          # دوال المساعدة لـ Tailwind
│       └── whatsapp.ts       # مولد روابط محادثات واتساب المباشرة
```

---

## 💻 التشغيل المحلي (Getting Started)

### 1. تثبيت الحزم:
```bash
npm install
```

### 2. تشغيل السيرفر المحلي:
```bash
npm run dev
```
افتح المتصفح على [http://localhost:3000](http://localhost:3000).

### 3. بناء النسخة الإنتاجية (Production Build):
```bash
npm run build
npm run start
```

---

## ⚙️ المتغيرات البيئية (Environment Variables)

أنشئ ملف `.env.local` في مسار المشروع الرئيسي (اختياري، الموقع يعمل بشكل كامل بدون أي إعدادات إضافية):

```bash
# رابط الموقع الأساسي (يُستخدم في الـ Canonical URL والـ Open Graph والـ Sitemap)
NEXT_PUBLIC_SITE_URL="https://dalydev.online"

# معرف Google Analytics 4 (اتركه فارغاً إن لم تكن بحاجة إليه)
NEXT_PUBLIC_GA_ID="G-XXXXXXXXXX"

# معرف Meta Pixel (اتركه فارغاً إن لم تكن بحاجة إليه)
NEXT_PUBLIC_META_PIXEL_ID="XXXXXXXXXXXXXXX"
```

---

## ✏️ تعديل المحتوى والبيانات (How to Edit Content)

جميع النصوص، روابط التواصل، المشاريع، تفاصيل الباقات، والأسئلة الشائعة موجودة في **ملف واحد فقط**:
📂 `src/content/site.ts`

- لتعديل رقم الواتساب: عدّل `brand.phoneRaw` و `brand.phoneFormatted`.
- لتعديل المشاريع: أضف أو عدّل في مصفوفة `projects.items`.
- لتعديل الباقات: عدّل على `packages.items` (حقل `price` اختياري، وسيظل مخفياً تلقائياً إذا تُرك فارغاً كما هو مطلوب).
- لتعديل الأسئلة الشائعة: أضف أو عدّل في `faq.items`.

---

## 🖼 إدارة الصور والشعارات (Brand & Project Images)

1. **شعار البراند (Logo):**
   - المسار: `public/brand/logo.png`.
   - يتم عرضه كشعار دائري محاط بتوهج نيون خفيف في الهيدر والفوتر والـ Open Graph. إذا لم يتم العثور على الملف، يظهر تلقائياً Fallback أنيق لأيقونة الكود `</>` واسم Daly Dev.

2. **صور سابقة الأعمال (Portfolio):**
   - المسار: `public/projects/<slug>.webp`.
   - يتم التعرف على الـ slug لكل مشروع من `site.ts`:
     - `dentista.webp`
     - `mg-home.webp`
     - `disney-kidz.webp`
     - `kemo.webp`
     - `gnoce.webp`
     - `vantage.webp`
   - في حال عدم وجود أي صورة، يقوم الموقع تلقائياً بعرض **CSS Placeholder احترافي** يحتوي على تدرج لوني مخصص مع الحروف الأولى من اسم المشروع وإطار المتصفح.

3. **صورة المؤسس (Founder):**
   - المسار: `public/founder.jpg`.
   - إذا غابت الصورة، تظهر شارة دائرية بتدرج نيون وحرفي "RE".

---

## 🚢 النشر على Vercel (Zero-Config Deploy)

المشروع مصمم ليعمل على **Vercel** بضغطة زر واحدة (Zero-Config):
1. ارفع المشروع على مستودع GitHub.
2. ادخل إلى [Vercel](https://vercel.com) واختر **Import Project**.
3. سيتعرف Vercel تلقائياً على Next.js وأوامر البناء:
   - Build Command: `next build`
   - Output Directory: `.next`
   - Install Command: `npm install`
4. يمكنك إضافة متغير `NEXT_PUBLIC_SITE_URL` في إعدادات البيئة (Environment Variables) برابط دومينك (مثل `https://dalydev.online`).
5. اضغط **Deploy**.
