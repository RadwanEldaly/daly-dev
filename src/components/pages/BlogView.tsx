"use client";

import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight, ShoppingBag, Layers3, Gauge, FileText } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { blogPosts, BlogPost } from "@/content/blog";

export function BlogView() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const posts = blogPosts[locale];

  // Drafts are hidden from public production reading
  const publicPosts = posts.filter((p) => !p.draft);
  const drafts = posts.filter((p) => p.draft);

  return (
    <div className="py-6 bg-bg text-main">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 sm:mb-14 text-start">
          <h2 className="text-3xl sm:text-4xl font-bold text-main tracking-tight mb-3">
            {isAr ? "مدونة Daly Dev" : "Daly Dev Blog"}
          </h2>
          <p className="text-sm sm:text-base text-secondary max-w-2xl leading-relaxed">
            {isAr
              ? "مقالات متخصصة وموجزة عن تطوير المواقع السريعة، تجارة إلكترونية، وتحسين محركات البحث في مصر."
              : "Concise, engineering-focused articles on fast web development, e-commerce, and SEO in Egypt."}
          </p>
        </div>

        {publicPosts.length > 0 ? (
          <div className="space-y-6">
            {publicPosts.map((post: BlogPost) => (
              <FadeIn key={post.slug}>
                <article className="p-6 sm:p-8 card-classic bg-surface">
                  <div className="flex items-center gap-3 text-xs text-muted mb-2">
                    <span>{post.date}</span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-main mb-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-secondary leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <Link
                    href={isAr ? `/blog/${post.slug}` : `/en/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
                  >
                    <span>{isAr ? "قراءة المقال" : "Read Article"}</span>
                    <Arrow className="w-3.5 h-3.5" />
                  </Link>
                </article>
              </FadeIn>
            ))}
          </div>
        ) : (
          <FadeIn>
            <div className="p-8 sm:p-12 card-classic bg-surface text-start space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-medium text-brand">
                  {isAr ? "قريباً في المدونة" : "Coming Soon"}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-main">
                  {isAr ? "مقالات قيد التجهيز والنشر" : "Articles Under Active Draft"}
                </h3>
                <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                  {isAr
                    ? "نعمل على كتابة مقالات تقنية عملية بدون حشو، إليك المواضيع القادمة:"
                    : "We are finalizing hands-on technical guides. Here are the upcoming topics:"}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {drafts.map((d, index) => {
                  const TopicIcon = [ShoppingBag, Layers3, Gauge][index] || FileText;
                  return (
                    <article key={d.slug} className="blog-topic-card">
                      <div className="blog-topic-card__visual">
                        <span className="blog-topic-card__grid" />
                        <span className="blog-topic-card__icon"><TopicIcon className="h-6 w-6" strokeWidth={1.6} /></span>
                        <span className="blog-topic-card__index">0{index + 1}</span>
                        <span className="blog-topic-card__meta">{isAr ? "موضوع قادم" : "UPCOMING TOPIC"}</span>
                      </div>
                      <div className="blog-topic-card__body">
                        <div className="flex items-center justify-between text-[11px] text-muted"><span>{d.readingTime}</span><span>{isAr ? "مسودة" : "DRAFT"}</span></div>
                        <h4 className="text-sm font-bold text-main leading-snug">{d.title}</h4>
                        <p className="text-xs text-secondary leading-relaxed">{d.excerpt}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </FadeIn>
        )}
      </div>
    </div>
  );
}
