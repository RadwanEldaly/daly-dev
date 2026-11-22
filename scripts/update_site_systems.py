with open('src/content/site.ts', 'r', encoding='utf-8') as f:
    content = f.read()

interface_code = '''
export interface SystemShowcaseItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
  badge: string;
  architecture: {
    frontend: string;
    backend: string;
    database: string;
    realtime: string;
  };
  metrics: {
    label: string;
    value: string;
    change?: string;
  }[];
  keyFeatures: string[];
  workflow: string[];
}

export interface SystemsPageContent {
  badge: string;
  title: string;
  subtitle: string;
  intro: string;
  tabLabel: string;
  items: SystemShowcaseItem[];
  architectureTitle: string;
  architectureSubtitle: string;
  ctaHeadline: string;
  ctaDescription: string;
}
'''

# 1. Add interface definitions right before export interface SiteContentData
target1 = 'export interface SiteContentData {'
assert target1 in content, "target1 not found"
content = content.replace(target1, interface_code + '\n' + target1, 1)

# 2. Add systemsPage: SystemsPageContent; to SiteContentData
target2 = '  contactPage: ContactPageContent;\n}'
replacement2 = '  contactPage: ContactPageContent;\n  systemsPage: SystemsPageContent;\n}'
assert target2 in content, "target2 not found"
content = content.replace(target2, replacement2, 1)

# 3. Add to ar navigation
target_nav_ar = '''      links: [
        { label: "الرئيسية", href: "/" },
        { label: "خدماتنا", href: "/services" },
        { label: "سابقة الأعمال", href: "/portfolio" },'''
replacement_nav_ar = '''      links: [
        { label: "الرئيسية", href: "/" },
        { label: "خدماتنا", href: "/services" },
        { label: "الأنظمة والداشبورد", href: "/systems" },
        { label: "سابقة الأعمال", href: "/portfolio" },'''
assert target_nav_ar in content, "target_nav_ar not found"
content = content.replace(target_nav_ar, replacement_nav_ar, 1)

# 4. Add to en navigation
target_nav_en = '''      links: [
        { label: "Home", href: "/en" },
        { label: "Services", href: "/en/services" },
        { label: "Work", href: "/en/portfolio" },'''
replacement_nav_en = '''      links: [
        { label: "Home", href: "/en" },
        { label: "Services", href: "/en/services" },
        { label: "Systems & Dashboards", href: "/en/systems" },
        { label: "Work", href: "/en/portfolio" },'''
assert target_nav_en in content, "target_nav_en not found"
content = content.replace(target_nav_en, replacement_nav_en, 1)

# 5. Add ar systemsPage before end of ar
ar_systems_content = '''    systemsPage: {
      badge: "الأنظمة البرمجية ولوحات التحكم",
      title: "هندسة أنظمة تشغيل وداشبورد مخصصة لإدارة العمليات",
      subtitle: "نبني منظومات ويب متكاملة، ولوحات تحكم فورية، وأنظمة ERP مخصصة لإدارة المخزون والتوريدات وتحليلات الإعلانات بدقة متناهية وسرعة استجابة فورية.",
      intro: "البيزنس المتنامي لا يمكن إدارته بملفات إكسل متناثرة أو برامج معقدة غير ملائمة. في Daly Dev، نصمم المنظومة بالكامل حول دورة عملك الحقيقية، مع ربط مباشر بواتساب، وصلاحيات للموظفين، ومزامنة لحظية بين الفروع والمخازن.",
      tabLabel: "اختر المنظومة لاستعراض لوحة التحكم والمواصفات:",
      items: [
        {
          id: "eldaly-wood",
          slug: "eldaly-wood",
          title: "منظومة الدالي لتجارة وتصنيع الأخشاب",
          client: "مصانع ومخازن الدالي للأخشاب (دمياط - القاهرة)",
          tagline: "نظام ERP مخصص لإدارة حركات أخشاب الزان والموسكي، تتبع المقاسات بالأمتار المكعبة، وحسابات الموردين والعملاء.",
          description: "لوحة إدارة عمليات متكاملة صُممت خصيصاً لتجار ومصنعي الأخشاب لحل معضلة قياسات الخشب المعقدة (أطوال وسماكات وتكعيب بالمتر المكعب)، ومتابعة الدفعات النقدية والشيكات الآجلة مع تنبيهات واتساب للموردين والعملاء.",
          image: "/projects/eldaly-wood.webp",
          accent: "#D65A3A",
          badge: "نظام تشغيل تجاري نشط",
          architecture: {
            frontend: "Next.js 15 App Router & Tailwind CSS",
            backend: "Node.js Edge Runtime & Server Actions",
            database: "PostgreSQL (Neon Serverless) + Prisma ORM",
            realtime: "WebSockets لحركات المخزن اللحظية",
          },
          metrics: [
            { label: "حركة مخزنية مسجلة", value: "1,450+", change: "شهرياً" },
            { label: "سرعة استعلامات الجرد", value: "0.3s", change: "Edge Caching" },
            { label: "دقة حساب التكعيب", value: "100%", change: "Zero Errors" },
            { label: "توفير هدر الحسابات", value: "40%", change: "شهرياً" },
          ],
          keyFeatures: [
            "حاسبة تكعيب خشب فورية بالأمتار المكعبة والأطوال التجارية",
            "دفتر حسابات مالي مزدوج لكل مورد وعميل مع سجل السدادات",
            "توليد فواتير ضريبية وأذون صرف مخزني مع باركود سريع",
            "إرسال كشوف الحساب وإشعارات السداد عبر واتساب تلقائياً",
            "صلاحيات دقيقة لأمناء المخازن، المحاسبين، والإدارة العليا",
          ],
          workflow: [
            "تسجيل وارد الخشب وتوزيع الكميات على عنابر التخزين",
            "تسعير الصفقات وتثبيت نسب الخصم المعتمدة للعملاء",
            "إصدار إذن الصرف وخصم الكميات من المخزون فورياً",
            "مزامنة الأرصدة وإصدار التقرير المالي اليومي للإدارة",
          ],
        },
        {
          id: "mg-dashboard",
          slug: "mg-dashboard",
          title: "لوحة تحليلات وإعلانات MG Home",
          client: "MG Home لخدمات الصيانة والتكييفات",
          tagline: "لوحة تتبع مركزية لحملات Google Ads والتحويل المباشر لمكالمات وواتساب وخط سير الفنيين.",
          description: "منظومة قياس أداء الحملات التسويقية التي تحول بيانات الزوار في الموقع إلى أرقام واضحة: من أي إعلان أتى العميل؟ ما الخدمة المطلوبة؟ وكم استغرق الرد عليه وتعيين الفني؟ مع ربط تلقائي بـ Meta Conversions API و Google Ads Offline Conversions.",
          image: "/projects/mg-dashboard.webp",
          accent: "#78816A",
          badge: "لوحة تحليلات تسويقية",
          architecture: {
            frontend: "React 19 & Next.js Analytics Suite",
            backend: "Google Ads API & Meta CAPI Webhooks",
            database: "ClickHouse / PostgreSQL Analytics",
            realtime: "Server-Sent Events (SSE) للتنبيهات الفورية",
          },
          metrics: [
            { label: "معدل تحويل الزوار لطلبات", value: "18.4%", change: "+35% نمو" },
            { label: "زمن الرد على العميل", value: "3.2 min", change: "استجابة فورية" },
            { label: "دقة تتبع النقرات والاتصال", value: "99.2%", change: "CAPI Ready" },
            { label: "خفض تكلفة العميل المكتسب", value: "-28%", change: "CPA Reduction" },
          ],
          keyFeatures: [
            "تتبع دقيق لكل نقرة على زر الاتصال وزر الواتساب في الموقع",
            "توزيع أوتوماتيكي لطلبات الصيانة على الفنيين حسب المنطقة الجغرافية",
            "لوحة تحكم إحصائية تعرض العائد الإعلاني الحقيقي (ROAS)",
            "سجل المكالمات والرسائل الواردة مع تقييم جودة الخدمة",
            "تنبيهات فورية للإدارة عند وجود طلب صيانة عاجل لم يتم الرد عليه",
          ],
          workflow: [
            "التقاط نقرة العميل في الموقع وربطها بمعرف الحملة الإعلانية",
            "إنشاء تذكرة خدمة فورية وإشعار المشرف الميداني عبر واتساب",
            "تسجيل نتيجة الزيارة وتحديث حالة الفاتورة ونظام الإعلانات",
            "احتساب أرباح كل حملة إعلانية بدقة وبدون تقديرات عشوائية",
          ],
        },
        {
          id: "vantage-telemetry",
          slug: "vantage-telemetry",
          title: "منظومة Vantage لإدارة الملاعب وتحليل أداء الرياضيين",
          client: "أكاديمية Vantage للتنس والرياضات التنافسية",
          tagline: "منظومة رقمية متقدمة لجدولة الملاعب، اشتراكات اللاعبين، وتتبع قياسات السرعة والضربات الذكية.",
          description: "حل متكامل للأندية والأكاديميات الرياضية يشمل نظام حجز ملاعب فوري يمنع التعارض، مع لوحة مدربين لتقييم أداء اللاعبين ومتابعة تجديد الاشتراكات عبر InstaPay والمحافظ الإلكترونية.",
          image: "/projects/vantage.webp",
          accent: "#D65A3A",
          badge: "منظومة رياضية متقدمة",
          architecture: {
            frontend: "Next.js App Router & Canvas Telemetry Charts",
            backend: "Node.js Edge Middleware & Redis Queues",
            database: "PostgreSQL & Supabase Auth",
            realtime: "WebSockets لجدول الملاعب التفاعلي",
          },
          metrics: [
            { label: "حجوزات ملاعب مؤتمتة", value: "100%", change: "Zero Conflicts" },
            { label: "معدل تجديد العضويات", value: "92%", change: "Auto-Reminders" },
            { label: "لاعبين ومشاركين نشطين", value: "380+", change: "شهرياً" },
            { label: "زمن تثبيت الحجز", value: "12s", change: "Instant Booking" },
          ],
          keyFeatures: [
            "جدول ملاعب تفاعلي لحظي يمنع أي حجز مزدوج بنسبة 100%",
            "تأكيد فوري لاشتراكات InstaPay مع مراجعة صورة الإيصال آلياً",
            "سجل طبي وتدريبي لكل لاعب مع تقارير تطور السرعة واللياقة",
            "إشعارات مجدولة بتذكير بمواعيد التمارين والبطولات القادمة",
            "لوحة إدارة الاشتراكات وحسابات المدربين ونسب التدريب الخاص",
          ],
          workflow: [
            "اختيار الملعب والساعة المتاحة عبر واجهة الموبايل السريعة",
            "تحويل الرسوم عبر InstaPay وتأكيد الحجز فورياً",
            "إشعار المدرب وإضافة الجلسة لتقويم التدريب المركزي",
            "تسجيل مؤشرات الأداء بعد انتهاء التدريب لمتابعة تطور اللاعب",
          ],
        },
      ],
      architectureTitle: "معاييرنا الهندسية في بناء الأنظمة السحابية",
      architectureSubtitle: "نستخدم أحدث بنية تقنية عالمية تجمع بين أقصى سرعة استجابة، أمان قواعد البيانات، واستقرار التشغيل 24/7 دون أي توقف.",
      ctaHeadline: "هل تحتاج منظومة مخصصة لإدارة مخزونك، مبيعاتك، أو عملياتك؟",
      ctaDescription: "تحدث مباشرة مع مهندس البرمجيات في Daly Dev لنناقش تفاصيل دورة عملك ونبني لك نموذجاً أولياً يحل تحدياتك بأعلى كفاءة.",
    },'''

target_contact_ar_end = '      locationValue: "القاهرة، جمهورية مصر العربية",\n    },\n  },\n  en: {'
assert target_contact_ar_end in content, "target_contact_ar_end not found"
content = content.replace(target_contact_ar_end, '      locationValue: "القاهرة، جمهورية مصر العربية",\n    },\n' + ar_systems_content + '\n  },\n  en: {', 1)

# 6. Add en systemsPage before end of en
en_systems_content = '''    systemsPage: {
      badge: "Enterprise Systems & Dashboards",
      title: "Engineered Internal Systems & Real-Time Operational Dashboards",
      subtitle: "We build bespoke ERP engines, high-speed operational dashboards, inventory management systems, and marketing analytics platforms designed specifically around your real business workflow.",
      intro: "Growing businesses cannot scale on messy Excel spreadsheets or rigid legacy software. At Daly Dev, we build custom web-based operating platforms with granular role permissions, instant WhatsApp automation, and real-time synchronization between branches and warehouses.",
      tabLabel: "Select a system to inspect its dashboard interface and technical specifications:",
      items: [
        {
          id: "eldaly-wood",
          slug: "eldaly-wood",
          title: "Eldaly Wood Manufacturing & Timber ERP",
          client: "Eldaly Timber Mills & Warehouses (Damietta - Cairo)",
          tagline: "Custom timber trade ERP handling cubic meter calculations, bulk lumber grading, supplier ledgers, and cash disbursements.",
          description: "An enterprise operations platform engineered for timber importers and furniture manufacturers. Solves complex multi-dimensional volumetric wood mathematics (length, thickness, cubic meters), with real-time supplier debit ledgers, check receivables, and automated WhatsApp balance statements.",
          image: "/projects/eldaly-wood.webp",
          accent: "#D65A3A",
          badge: "Active Industrial ERP",
          architecture: {
            frontend: "Next.js 15 App Router & Tailwind CSS",
            backend: "Node.js Edge Runtime & Server Actions",
            database: "PostgreSQL (Neon Serverless) + Prisma ORM",
            realtime: "WebSockets for instant inventory changes",
          },
          metrics: [
            { label: "Monthly Stock Movements", value: "1,450+", change: "Audited" },
            { label: "Inventory Query Speed", value: "0.3s", change: "Edge Caching" },
            { label: "Calculation Accuracy", value: "100%", change: "Zero Errors" },
            { label: "Accounting Waste Saved", value: "40%", change: "Monthly" },
          ],
          keyFeatures: [
            "Real-time volumetric lumber math engine (cubic meters & trade specs)",
            "Double-entry accounting ledger for suppliers and commercial buyers",
            "Barcode-integrated dispatch notes and formal tax invoices",
            "Automated customer statement delivery via WhatsApp Cloud API",
            "Granular role-based security: Warehousemen, Accountants, Directors",
          ],
          workflow: [
            "Inspect and record incoming lumber shipments into warehouse bays",
            "Price commercial deals with locked client credit boundaries",
            "Generate dispatch release slips and deduct stock instantaneously",
            "Sync receivables and deliver daily management P&L summaries",
          ],
        },
        {
          id: "mg-dashboard",
          slug: "mg-dashboard",
          title: "MG Home Lead Intelligence & Dispatch Dashboard",
          client: "MG Home HVAC & Appliance Services",
          tagline: "Centralized tracking dashboard connecting Google Ads click-to-call events with field technician dispatch.",
          description: "A specialized lead management engine that transforms website visitors into verified jobs. Pinpoints exactly which Google search keyword or social ad generated each call or WhatsApp conversation, logs response latency, and tracks field completion with Meta CAPI synchronization.",
          image: "/projects/mg-dashboard.webp",
          accent: "#78816A",
          badge: "Marketing Intelligence",
          architecture: {
            frontend: "React 19 & Next.js Analytics Suite",
            backend: "Google Ads API & Meta CAPI Webhooks",
            database: "ClickHouse / PostgreSQL Analytics",
            realtime: "Server-Sent Events (SSE) for instant alerts",
          },
          metrics: [
            { label: "Visitor-to-Inquiry Rate", value: "18.4%", change: "+35% Growth" },
            { label: "Average Response Time", value: "3.2 min", change: "Sub-4min" },
            { label: "Call/WhatsApp Attribution", value: "99.2%", change: "CAPI Ready" },
            { label: "Acquisition Cost Savings", value: "-28%", change: "CPA Reduction" },
          ],
          keyFeatures: [
            "100% accurate attribution tracking for phone calls and WhatsApp chats",
            "Automatic geographical technician assignment based on customer zone",
            "Live ROAS (Return On Ad Spend) analytics dashboard for management",
            "Customer history archive with service rating and warranty log",
            "Instant escalation alerts when high-priority repair calls go unhandled",
          ],
          workflow: [
            "Capture incoming customer inquiry and attach UTM and ad session data",
            "Generate immediate dispatch ticket and alert territory supervisor",
            "Log on-site diagnosis and update invoice status and ad conversion status",
            "Calculate exact campaign profitability with zero guesswork",
          ],
        },
        {
          id: "vantage-telemetry",
          slug: "vantage-telemetry",
          title: "Vantage Tennis Court Telemetry & Club ERP",
          client: "Vantage Tennis Academy & Competitive Club",
          tagline: "Real-time court scheduling engine, player athletic telemetry, and automated recurring membership platform.",
          description: "A comprehensive digital ecosystem for tennis academies featuring conflict-free court reservations, instant InstaPay payment reconciliation, coach assignments, and athlete performance telemetry tracking.",
          image: "/projects/vantage.webp",
          accent: "#D65A3A",
          badge: "Athletic Operations Platform",
          architecture: {
            frontend: "Next.js App Router & Canvas Telemetry Charts",
            backend: "Node.js Edge Middleware & Redis Queues",
            database: "PostgreSQL & Supabase Auth",
            realtime: "WebSockets for interactive court availability",
          },
          metrics: [
            { label: "Automated Court Bookings", value: "100%", change: "Zero Conflicts" },
            { label: "Membership Retention", value: "92%", change: "Auto-Reminders" },
            { label: "Active Players Tracked", value: "380+", change: "Monthly" },
            { label: "Booking Confirmation Speed", value: "12s", change: "Instant Booking" },
          ],
          keyFeatures: [
            "Interactive real-time court availability grid preventing double-booking",
            "Instant InstaPay confirmation with automated receipt verification",
            "Player physical fitness log, serve speed metrics, and match statistics",
            "Automated schedule reminder notifications for matches and tournaments",
            "Trainer timesheet tracking and private lesson commission calculations",
          ],
          workflow: [
            "Select available court, time slot, and preferred trainer on mobile",
            "Transfer fees via InstaPay and receive instant booking pass",
            "Sync trainer schedule and calendar invitations automatically",
            "Log post-match athletic metrics to guide long-term athlete development",
          ],
        },
      ],
      architectureTitle: "Our Engineering Standards for Mission-Critical Systems",
      architectureSubtitle: "We engineer custom web platforms using industry-leading cloud architecture: sub-second latency, rock-solid data integrity, and 24/7 high availability.",
      ctaHeadline: "Ready to build a custom operating system for your business?",
      ctaDescription: "Connect directly with our lead software architect at Daly Dev. We will dissect your workflow and engineer a high-performance system built specifically for your operations.",
    },'''

target_contact_en_end = '      locationValue: "Cairo, Egypt",\n    },\n  },\n};'
assert target_contact_en_end in content, "target_contact_en_end not found"
content = content.replace(target_contact_en_end, '      locationValue: "Cairo, Egypt",\n    },\n' + en_systems_content + '\n  },\n};', 1)

with open('src/content/site.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print('Updated site.ts successfully!')
