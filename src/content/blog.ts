export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  readingTime: string;
  excerpt: string;
  content: string; // TODO(radwan)
  draft: boolean;
}

export const blogPosts: Record<"ar" | "en", BlogPost[]> = {
  ar: [
    {
      slug: "ecommerce-cost-egypt",
      title: "تكلفة متجر إلكتروني في مصر",
      date: "2026-11",
      readingTime: "4 دقائق",
      excerpt: "دليل عملي لتكاليف تصميم وتطوير متجر إلكتروني سريع مع طرق الدفع المصرية.",
      content: "TODO(radwan): full article draft",
      draft: true,
    },
    {
      slug: "shopify-vs-coded",
      title: "Shopify ولا موقع مبرمج؟",
      date: "2026-11",
      readingTime: "5 دقائق",
      excerpt: "مقارنة دقيقة بين شوبيفاي وبرمجة الكود المخصص وأيهما أنسب لعملك.",
      content: "TODO(radwan): full article draft",
      draft: true,
    },
    {
      slug: "speed-up-website",
      title: "إزاي تسرّع موقعك",
      date: "2026-11",
      readingTime: "3 دقائق",
      excerpt: "أهم الخطوات التقنية لتقليل زمن تحميل الموقع إلى أقل من ثانية.",
      content: "TODO(radwan): full article draft",
      draft: true,
    },
  ],
  en: [
    {
      slug: "ecommerce-cost-egypt",
      title: "Cost of Building an Online Store in Egypt",
      date: "2026-11",
      readingTime: "4 min read",
      excerpt: "A practical guide to e-commerce development costs and payment gateways in Egypt.",
      content: "TODO(radwan): full article draft",
      draft: true,
    },
    {
      slug: "shopify-vs-coded",
      title: "Shopify vs Custom Coded Website",
      date: "2026-11",
      readingTime: "5 min read",
      excerpt: "Comparing performance, long-term costs, and flexibility for modern brands.",
      content: "TODO(radwan): full article draft",
      draft: true,
    },
    {
      slug: "speed-up-website",
      title: "How to Speed Up Your Website",
      date: "2026-11",
      readingTime: "3 min read",
      excerpt: "Key technical steps to achieve sub-second load times on mobile.",
      content: "TODO(radwan): full article draft",
      draft: true,
    },
  ],
};
