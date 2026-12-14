"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { blogPosts, BlogPost } from "@/content/blog";
import { renderBidiText } from "@/lib/format-bidi";
import { cn } from "@/lib/utils";

export function BlogView() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const posts = blogPosts[locale].filter((p) => !p.draft);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(posts[0]?.slug ?? null);

  return (
    <div className="py-6 bg-bg text-main">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 sm:mb-14 text-start">
          <h2 className="text-3xl sm:text-4xl font-bold text-main tracking-tight mb-3">
            {isAr ? "مدونة Daly Dev" : "Daly Dev Blog"}
          </h2>
          <p className="text-sm sm:text-base text-secondary max-w-2xl leading-relaxed">
            {isAr
              ? "مقالات هندسية وعملية حول تطوير المواقع السريعة، التجارة الإلكترونية، وأنظمة إدارة الأعمال."
              : "Engineering and business guides on fast web architecture, e-commerce conversion, and custom systems."}
          </p>
        </div>

        <div className="space-y-6">
          {posts.map((post: BlogPost) => {
            const isOpen = expandedSlug === post.slug;
            const panelId = `blog-panel-${post.slug}`;
            const buttonId = `blog-toggle-${post.slug}`;

            return (
              <FadeIn key={post.slug}>
                <article className="p-6 sm:p-8 card-classic bg-surface">
                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted mb-2 tabular-nums">
                    <span>{post.date}</span>
                    <span aria-hidden="true">•</span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-main mb-2 leading-snug">
                    {renderBidiText(post.title)}
                  </h3>
                  <p className="text-sm sm:text-base text-secondary leading-relaxed mb-4">
                    {renderBidiText(post.excerpt)}
                  </p>

                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setExpandedSlug(isOpen ? null : post.slug)}
                    className="inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-main hover:text-secondary transition-colors cursor-pointer"
                  >
                    <span>
                      {isOpen
                        ? isAr
                          ? "إخفاء المقال"
                          : "Hide Article"
                        : isAr
                          ? "قراءة المقال كاملاً"
                          : "Read Full Article"}
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 shrink-0 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="mt-5 pt-5 border-t border-border space-y-5 text-sm sm:text-base text-secondary leading-relaxed"
                    >
                      <p className="font-medium text-main">
                        {renderBidiText(post.content)}
                      </p>
                      {post.sections.map((section) => (
                        <div key={section.heading} className="space-y-2">
                          <h4 className="text-base sm:text-lg font-bold text-main">
                            {renderBidiText(section.heading)}
                          </h4>
                          {section.paragraphs.map((para, pIdx) => (
                            <p key={pIdx}>{renderBidiText(para)}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </div>
  );
}
