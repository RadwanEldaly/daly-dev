export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  readingTime: string;
  excerpt: string;
  content: string;
  sections: BlogSection[];
  draft: boolean;
}

export const blogPosts: Record<"ar" | "en", BlogPost[]> = {
  ar: [
    {
      slug: "ecommerce-cost-egypt",
      title: "تكلفة بناء متجر إلكتروني في مصر: ما الذي يحدد الميزانية فعلياً؟",
      date: "2026-11",
      readingTime: "4 دقائق",
      excerpt: "دليل عملي لفهم العناصر التقنية التي تحدد تكلفة تطوير متجر إلكتروني سريع مع بوابات الدفع المحلية.",
      content:
        "تختلف تكلفة إنشاء متجر إلكتروني حسب البنية التقنية ونوع التخصيص وطرق الدفع والشحن المطلوبة. الفهم الواضح لهذه العناصر يحميك من المفاجآت المتكررة.",
      sections: [
        {
          heading: "1. البنية الأساسية: قالب جاهز أم كود مخصص؟",
          paragraphs: [
            "القوالب الجاهزة تبدأ بتكلفة أولية أقل، لكنها غالباً تفرض اشتراكات شهرية متكررة لإضافات السلة وتعدد العملات وتحسين السرعة، ومع زيادة عدد المنتجات يصبح تعديل الواجهة أبطأ وأكثر تقييداً.",
            "في المقابل، بناء واجهة مخصصة باستخدام Next.js أو تطوير قسم Shopify احترافي يمنحك تحكماً كاملاً في سرعة الجوال وتدفق الطلب، دون الاعتماد على عشرات الإضافات الثقيلة.",
          ],
        },
        {
          heading: "2. بوابات الدفع وسلوك المشتري في مصر",
          paragraphs: [
            "الغالبية العظمى من الطلبات في السوق المصري تعتمد على الدفع عند الاستلام (COD) أو التحويلات الفورية مثل InstaPay قبل تفعيل بطاقات الدفع الإلكتروني عبر Paymob أو Kashier أو Fawry.",
            "تقليل عدد الخطوات في صفحة إتمام الطلب وإظهار تفاصيل التحويل بوضوح يرفع نسبة إتمام الطلبات من إعلانات الهاتف مقارنة بالاستمارات المعقدة.",
          ],
        },
        {
          heading: "3. الإدارة بعد الإطلاق: الدومين والاستضافة ولوحة التحكم",
          paragraphs: [
            "احرص عند الاتفاق على أي متجر على فصل تكلفة البناء عن مصاريف التشغيل السنوية للدومين والاستضافة، والتأكد من امتلاكك الكامل للكود وحسابات الاستضافة والبيانات منذ اليوم الأول.",
          ],
        },
      ],
      draft: false,
    },
    {
      slug: "shopify-vs-coded",
      title: "Shopify أم موقع مبرمج بالكود؟ أيهما أنسب لنشاطك؟",
      date: "2026-11",
      readingTime: "5 دقائق",
      excerpt: "مقارنة تقنية وتجارية بين متاجر Shopify وتطبيقات Next.js المخصصة من حيث السرعة والتكلفة والمرونة.",
      content:
        "الاختيار بين Shopify والبرمجة المخصصة لا يتعلق بالأفضل مطلقاً، بل بطبيعة الكتالوج، خطة الإعلانات، وتكاليف التشغيل على المدى المتوسط.",
      sections: [
        {
          heading: "متى يكون Shopify خياراً عملياً؟",
          paragraphs: [
            "إذا كان لديك كتالوج منتجات متعدد المقاسات والألوان وتحتاج إلى لوحة إدارة مخزون وتكامل جاهز مع شركات الشحن وتطبيقات التسويق، فإن Shopify يختصر وقت التشغيل بشكل كبير، بشرط تخصيص الثيم وسلة الشراء بلغة Liquid لتفادي بطء القوالب الافتراضية.",
          ],
        },
        {
          heading: "متى تتفوق البرمجة المخصصة (Next.js)؟",
          paragraphs: [
            "عندما تحتاج إلى سرعة استجابة عالية على باقات الإنترنت المحدودة، أو واجهة مخصصة بالكامل لهوية البراند، أو ربط مباشر مع نظام مبيعات ومخزون داخلي (ERP) دون التزام باشتراكات تطبيقات شهرية متراكمة.",
          ],
        },
        {
          heading: "القاعدة العملية لاتخاذ القرار",
          paragraphs: [
            "ابدأ بتحديد دورة الطلب الفعلية: كيف يصل العميل من الإعلان، كيف يختار المنتج، وكيف يتابع فريقك الطلب؟ الإجابة عن هذه الأسئلة تحسم المنصة الأنسب قبل كتابة سطر كود واحد.",
          ],
        },
      ],
      draft: false,
    },
    {
      slug: "speed-up-website",
      title: "كيف تسرّع موقعك وتخفض زمن التحميل على الجوال؟",
      date: "2026-11",
      readingTime: "4 دقائق",
      excerpt: "خطوات هندسية عملية لتحسين Core Web Vitals وتقليل استهلاك المعالج والبيانات على هواتف الزوار.",
      content:
        "البطء على الجوال يرفع تكلفة الإعلان لأن الزائر يغادر الصفحة قبل ظهور المحتوى الأساسي. تحسين السرعة يبدأ من هندسة التحميل وليس من إضافات الكاش فقط.",
      sections: [
        {
          heading: "1. تحسين الصور والخطوط قبل العرض",
          paragraphs: [
            "استخدام صيغ حديثة مثل WebP وAVIF مع تحديد أبعاد الصور مسبقاً يمنع اهتزاز الصفحة (CLS) ويقلل حجم البيانات المحملة بنسبة كبيرة، كما أن تحميل الخطوط عبر next/font يحافظ على استقرار النص دون وميض.",
          ],
        },
        {
          heading: "2. تقليل سكريبتات الطرف الثالث وحظر التمرير",
          paragraphs: [
            "تضمين أدوات التتبع بشكل مؤجل بعد التفاعل الأول، والاستغناء عن فلاتر CSS الثقيلة مثل blur والرسوم المتحركة المستمرة أثناء التمرير، يحافظان على سلاسة الإطارات حتى على الهواتف المتوسطة.",
          ],
        },
        {
          heading: "3. التوليد المسبق للصفحات (Static / Server Rendering)",
          paragraphs: [
            "تقديم صفحات HTML جاهزة من السيرفر أو الـ Edge مع حزم JavaScript محدودة يجعل المحتوى الرئيسي يظهر فوراً أمام الزائر قبل تشغيل أي منطق تفاعلي إضافي.",
          ],
        },
      ],
      draft: false,
    },
  ],
  en: [
    {
      slug: "ecommerce-cost-egypt",
      title: "Cost of Building an Online Store in Egypt: What Actually Drives Budget?",
      date: "2026-11",
      readingTime: "4 min read",
      excerpt: "A practical breakdown of the architectural and operational factors behind building a fast storefront with local Egyptian payment flows.",
      content:
        "E-commerce development cost depends on architecture, custom UI scope, and local checkout workflows rather than page count alone.",
      sections: [
        {
          heading: "1. Foundation: Off-the-Shelf Templates vs Custom Code",
          paragraphs: [
            "Generic templates keep upfront costs low, but stacked monthly plugin fees and bloated scripts gradually slow down mobile browsing and restrict checkout customization.",
            "Engineering a tailored Next.js storefront or custom Shopify Liquid architecture keeps runtime overhead minimal and gives you full control over mobile product discovery and checkout speed.",
          ],
        },
        {
          heading: "2. Local Payment & Order Confirmation Flows",
          paragraphs: [
            "In Egypt, most stores rely on Cash on Delivery (COD) and instant transfer verification like InstaPay alongside card gateways such as Paymob or Kashier.",
            "Reducing friction at checkout—clear shipping rules, mobile-first inputs, and instant WhatsApp fallback—consistently improves paid campaign return more than decorative UI widgets.",
          ],
        },
        {
          heading: "3. Ownership & Post-Launch Operations",
          paragraphs: [
            "Before commissioning any build, separate one-time engineering scope from annual domain and hosting renewals, and ensure full repository, domain, and dashboard ownership from day one.",
          ],
        },
      ],
      draft: false,
    },
    {
      slug: "shopify-vs-coded",
      title: "Shopify vs Custom Coded Website: Which Fits Your Business Stage?",
      date: "2026-11",
      readingTime: "5 min read",
      excerpt: "Comparing mobile performance, long-term operating cost, and system integration between Shopify and custom Next.js builds.",
      content:
        "Choosing between Shopify and a custom-coded Next.js storefront comes down to catalog complexity, operational workflows, and long-term control.",
      sections: [
        {
          heading: "When Shopify Makes the Most Sense",
          paragraphs: [
            "If you manage dozens of variants, frequent inventory updates, and standardized shipping apps, Shopify accelerates launch—provided you customize Liquid sections and the cart drawer cleanly instead of relying on heavy drag-and-drop apps.",
          ],
        },
        {
          heading: "When Custom Next.js Architecture Wins",
          paragraphs: [
            "When you need responsive mobile navigation over cellular connections, tailored brand interaction, or tight integration with internal ERP, invoicing, and production workflows without recurring per-app subscriptions.",
          ],
        },
        {
          heading: "Making a Practical Decision",
          paragraphs: [
            "Map your real order lifecycle first: ad click to landing page, product selection, payment confirmation, and team fulfillment. Pick the stack that removes bottlenecks across that exact flow.",
          ],
        },
      ],
      draft: false,
    },
    {
      slug: "speed-up-website",
      title: "How to Speed Up Your Website on Mobile Connections",
      date: "2026-11",
      readingTime: "4 min read",
      excerpt: "Concrete engineering steps to improve Core Web Vitals, cut main-thread blocking, and keep scrolling smooth on budget devices.",
      content:
        "Slow mobile pages silently inflate ad acquisition costs. Meaningful performance gains come from disciplined asset delivery and lightweight rendering.",
      sections: [
        {
          heading: "1. Right-Size Media & Prevent Layout Shifts",
          paragraphs: [
            "Serving WebP/AVIF assets with explicit aspect ratios eliminates cumulative layout shift (CLS) and reduces transfer size dramatically, while self-hosted font loading prevents invisible-text flashes.",
          ],
        },
        {
          heading: "2. Trim Main-Thread Paint & Third-Party Blocking",
          paragraphs: [
            "Deferring analytics tags until idle and avoiding expensive runtime CSS blur filters, SVG turbulence overlays, or continuous scroll-linked repaints keeps frame times smooth even under 4x CPU throttling.",
          ],
        },
        {
          heading: "3. Pre-Render Core Pages",
          paragraphs: [
            "Delivering statically pre-rendered or server-rendered HTML with minimal client JavaScript ensures visitors see headings, offers, and primary actions immediately before hydration completes.",
          ],
        },
      ],
      draft: false,
    },
  ],
};
