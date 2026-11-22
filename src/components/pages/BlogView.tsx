"use client";

import Link from "next/link";
import { Clock, ArrowUpLeft, ArrowUpRight, BookOpen } from "lucide-react";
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
    <div className="py-12 sm:py-16 md:py-20 bg-bg text-main">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-14 text-start">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-brand-soft text-brand text-xs font-semibold mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{isAr ? "كتابات تقنية وهندسية" : "Engineering & Insights"}</span>
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-main tracking-tight mb-3">
            {isAr ? "مدونة Daly Dev" : "Daly Dev Blog"}
          </h1>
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
                <article className="p-6 sm:p-8 rounded-2xl border border-subtle bg-surface card-glass transition-all">
                  <div className="flex items-center gap-3 text-xs text-muted font-mono mb-2">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{post.readingTime}</span>
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-main mb-2">
                    {post.title}
                  </h2>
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
            <div className="p-8 sm:p-12 rounded-2xl border border-brand-border bg-surface text-start card-glass space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-brand uppercase tracking-wider">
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
                {drafts.map((d) => (
                  <div
                    key={d.slug}
                    className="p-4 rounded-xl bg-surface-2 border border-subtle space-y-2"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted">
                      <span>{d.readingTime}</span>
                      <span className="px-1.5 py-0.5 rounded bg-brand-soft text-brand text-[10px]">
                        draft
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-main leading-snug">{d.title}</h4>
                    <p className="text-xs text-secondary leading-relaxed">{d.excerpt}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        )}
      </div>
    </div>
  );
}
