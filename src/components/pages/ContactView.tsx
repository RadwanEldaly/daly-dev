"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getFormBudgetOptions } from "@/content/pricing";
import { FadeIn } from "@/components/ui/FadeIn";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { submitContactForm } from "@/app/actions/contact";
import { trackCustomEvent } from "@/components/analytics/Analytics";

interface SelectOption {
  value: string;
  label: string;
}

const PROJECT_TYPE_OPTIONS: Record<"ar" | "en", SelectOption[]> = {
  ar: [
    { value: "متجر إلكتروني", label: "متجر إلكتروني مخصص (Next.js / Shopify)" },
    { value: "موقع شركة أو خدمات", label: "موقع تعريفي للشركة أو العيادة" },
    { value: "صفحة هبوط إعلانية", label: "صفحة هبوط إعلانية سريعة (Landing Page)" },
    { value: "نظام إداري أو برمجيات خاصة", label: "تطوير نظام مالي أو إداري مخصص" },
  ],
  en: [
    { value: "Online Store", label: "Custom E-Commerce (Next.js / Shopify)" },
    { value: "Corporate Website", label: "Corporate or Clinic Website" },
    { value: "Landing Page", label: "High-Converting Landing Page" },
    { value: "Custom Software", label: "Custom Management System" },
  ],
};

export function ContactView() {
  const { content, locale } = useLanguage();
  const { brand } = content;
  const isAr = locale === "ar";
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; whatsapp?: string; email?: string }>({});

  const projectTypes = PROJECT_TYPE_OPTIONS[locale as "ar" | "en"] || PROJECT_TYPE_OPTIONS.ar;
  const budgetOptions = getFormBudgetOptions(locale);

  // Form State: DALY-022 defaults to first option's value
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(projectTypes[0].value);
  const [budget, setBudget] = useState(budgetOptions[0].value);
  const [message, setMessage] = useState("");

  // Prefilled WhatsApp Fallback
  const generatedWhatsAppMsg = isAr
    ? `السلام عليكم يا بشمهندس رضوان، اسمي ${name || "..."} وحابب أستفسر عن ${projectType}، الميزانية المقترحة: ${budget}.${message ? `\nتفاصيل: ${message}` : ""}`
    : `Hello Radwan, my name is ${name || "..."} and I'm inquiring about a ${projectType}, proposed scope: ${budget}.${message ? `\nNotes: ${message}` : ""}`;

  const fallbackWhatsAppUrl = buildWhatsAppUrl(generatedWhatsAppMsg);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await submitContactForm(formData);
      if (res.ok) {
        trackCustomEvent("Lead", { form: "contact_inquiry" });
        setSubmitted(true);
      } else {
        if (res.error === "validation") {
          if (res.field === "whatsapp") {
            setFieldErrors({
              whatsapp: isAr
                ? "يرجى إدخال رقم هاتف أو واتساب مصري صحيح (مثال: 01012345678)."
                : "Please enter a valid Egyptian mobile number (e.g. 01012345678).",
            });
          } else if (res.field === "name") {
            setFieldErrors({
              name: isAr
                ? "يرجى كتابة اسمك الكريم (من 2 إلى 80 حرفاً)."
                : "Please enter your name (2–80 characters).",
            });
          } else if (res.field === "email") {
            setFieldErrors({
              email: isAr
                ? "يرجى إدخال بريد إلكتروني صحيح أو تركه فارغاً."
                : "Please enter a valid email address or leave it blank.",
            });
          } else {
            setErrorMessage(
              isAr ? "يرجى التحقق من صحة البيانات المدخلة." : "Please check your inputs."
            );
          }
        } else {
          setErrorMessage(
            isAr
              ? "تعذر إرسال النموذج مؤقتاً عبر البريد. يمكنك مراسلتنا فوراً عبر واتساب بضغطة واحدة بالأسفل."
              : "Could not send form right now. You can chat with us directly on WhatsApp below."
          );
        }
      }
    });
  };

  return (
    <div className="py-6 bg-bg text-main">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Main Contact Form (Col 7) */}
        <div className="lg:col-span-7">
          <FadeIn>
            <div className="card-classic bg-surface p-6 sm:p-8 lg:p-10">
              <div className="mb-8 pb-5 border-b border-border">
                <p className="text-xs font-medium text-secondary mb-2">
                  {isAr ? "طلب مشروع أو استشارة" : "Project Inquiry"}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-main">
                  {isAr ? "ابدأ مشروعك معنا" : "Start Your Project"}
                </h2>
                <p className="text-sm text-secondary mt-1">
                  {isAr
                    ? "املأ النموذج وسنتواصل معك في أقرب وقت."
                    : "Fill in the details and we will reach out as soon as possible."}
                </p>
              </div>

              {submitted ? (
                <div role="status" aria-live="polite" className="p-8 rounded-xl bg-surface-2 border border-border text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-whatsapp/10 text-whatsapp flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6 text-whatsapp" />
                  </div>
                  <h3 className="text-xl font-bold text-main">
                    {isAr ? "تم إرسال طلبك بنجاح!" : "Inquiry Received!"}
                  </h3>
                  <p className="text-sm text-secondary max-w-md mx-auto">
                    {isAr
                      ? "شكراً لك. سنراجع متطلبات مشروعك ونتواصل معك عبر واتساب مباشرة."
                      : "Thank you. We will review your project requirements and message you on WhatsApp shortly."}
                  </p>
                  <div className="pt-2">
                    <WhatsAppLink
                      href={fallbackWhatsAppUrl}
                      source="contact_form_success"
                      className="btn-whatsapp w-full sm:w-auto"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
                      <span>{isAr ? "أو تحدث معنا فوراً على واتساب" : "Or Chat Directly on WhatsApp"}</span>
                    </WhatsAppLink>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
                  {/* Honeypot field */}
                  <div className="hidden" aria-hidden="true">
                    <input
                      type="text"
                      name="website_url_hp"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {/* Error Notification Banner */}
                  {errorMessage && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-start space-y-2.5"
                    >
                      <p className="text-xs sm:text-sm font-semibold text-[#B91C1C]">
                        {errorMessage}
                      </p>
                      <div>
                        <a
                          href={fallbackWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-whatsapp !h-9 !text-xs inline-flex"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 fill-current shrink-0 text-white" />
                          <span>{isAr ? "إرسال الطلب عبر واتساب مباشرة" : "Send Directly via WhatsApp"}</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Name & WhatsApp Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="text-xs font-bold text-main block mb-1.5">
                        {isAr ? "الاسم الكريم *" : "Your Name *"}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? "name-error" : undefined}
                        placeholder={isAr ? "مثال: أحمد محمد" : "e.g. John Doe"}
                        className="w-full h-11 px-3.5 rounded-lg bg-surface-2 border border-border text-sm text-main placeholder:text-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand"
                      />
                      {fieldErrors.name && (
                        <p id="name-error" role="alert" className="text-xs text-[#B91C1C] mt-1 font-medium">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-whatsapp" className="text-xs font-bold text-main block mb-1.5">
                        {isAr ? "رقم الهاتف / واتساب *" : "Phone / WhatsApp *"}
                      </label>
                      <input
                        id="contact-whatsapp"
                        type="tel"
                        name="whatsapp"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        value={whatsapp}
                        onChange={(e) => {
                          setWhatsapp(e.target.value);
                          if (fieldErrors.whatsapp) setFieldErrors((prev) => ({ ...prev, whatsapp: undefined }));
                        }}
                        aria-invalid={Boolean(fieldErrors.whatsapp)}
                        aria-describedby={fieldErrors.whatsapp ? "whatsapp-error" : undefined}
                        placeholder="01xxxxxxxxx"
                        dir="ltr"
                        className="w-full h-11 px-3.5 rounded-lg bg-surface-2 border border-border text-sm text-main placeholder:text-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand tabular-nums"
                      />
                      {fieldErrors.whatsapp && (
                        <p id="whatsapp-error" role="alert" className="text-xs text-[#B91C1C] mt-1 font-medium">
                          {fieldErrors.whatsapp}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Optional Email */}
                  <div>
                    <label htmlFor="contact-email" className="text-sm font-bold text-main block mb-1.5">
                      {isAr ? "البريد الإلكتروني (اختياري)" : "Email Address (Optional)"}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? "email-error" : undefined}
                      placeholder="name@example.com"
                      dir="ltr"
                      className="w-full h-11 px-3.5 rounded-[var(--radius-input)] bg-surface-2 border border-border text-sm text-main placeholder:text-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand"
                    />
                    {fieldErrors.email && (
                      <p id="email-error" role="alert" className="text-xs text-[#B91C1C] mt-1 font-medium">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  {/* Project Type */}
                  <div>
                    <label htmlFor="contact-project-type" className="text-xs font-bold text-main block mb-1.5">
                      {isAr ? "نوع المشروع المطلوب" : "Project Type"}
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg bg-surface-2 border border-border text-sm text-main focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand"
                    >
                      {projectTypes.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Budget Scope */}
                  <div>
                    <label htmlFor="contact-budget" className="text-xs font-bold text-main block mb-1.5">
                      {isAr ? "الميزانية التقديرية" : "Estimated Budget"}
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg bg-surface-2 border border-border text-sm text-main focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand"
                    >
                      {budgetOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Notes / Message */}
                  <div>
                    <label htmlFor="contact-message" className="text-xs font-bold text-main block mb-1.5">
                      {isAr ? "ملاحظات أو روابط مراجع" : "Project Notes or References"}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={isAr ? "اشرح فكرتك باختصار، وما هي أهم أهدافك من الموقع..." : "Briefly describe your vision and key objectives..."}
                      className="w-full p-3.5 rounded-lg bg-surface-2 border border-border text-sm text-main placeholder:text-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand"
                    />
                  </div>

                  {/* Submit Button + Privacy Note */}
                  <div className="space-y-3">
                    <button
                      type="submit"
                      disabled={isPending}
                      className="btn-primary w-full h-11 text-sm font-semibold"
                    >
                      <Send className="w-4 h-4 shrink-0" />
                      <span>
                        {isPending
                          ? (isAr ? "جاري الإرسال..." : "Sending...")
                          : (isAr ? "إرسال طلب المشروع" : "Submit Inquiry")}
                      </span>
                    </button>

                    <p className="text-xs text-muted text-center">
                      {isAr ? "بإرسال النموذج، فإنك توافق على " : "By submitting, you agree to our "}
                      <Link
                        href={isAr ? "/privacy" : "/en/privacy"}
                        className="underline hover:text-main transition-colors"
                      >
                        {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
                      </Link>
                      .
                    </p>
                  </div>
                </form>
              )}
            </div>
          </FadeIn>
        </div>

        {/* Sidebar Info & Direct Channels (Col 5) */}
        <div className="lg:col-span-5 space-y-6">
          <FadeIn delay={0.1}>
            <div className="card-classic bg-surface p-6 sm:p-8 space-y-6">
              <h3 className="text-lg font-bold text-main pb-1">
                {isAr ? "قنوات التواصل المباشر" : "Direct Channels"}
              </h3>

              {/* WhatsApp Fast Track */}
              <div className="p-4 rounded-lg bg-whatsapp/10 border border-whatsapp/20 space-y-2">
                <div className="flex items-center gap-2 text-whatsapp font-bold text-sm">
                  <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
                  <span>{isAr ? "تواصل فوري عبر واتساب" : "Instant WhatsApp"}</span>
                </div>
                <p className="text-sm text-secondary leading-relaxed">
                  {isAr
                    ? "رد مباشر من المهندس المسؤول في أقرب وقت خلال ساعات العمل."
                    : "Direct response from lead software engineer during business hours."}
                </p>
                <WhatsAppLink
                  href={buildWhatsAppUrl(isAr ? "السلام عليكم، حابب أستفسر عن تطوير موقع مع Daly Dev." : "Hello, I'd like to consult about web development.")}
                  source="contact_sidebar"
                  className="btn-whatsapp btn-md w-full mt-2"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 fill-current shrink-0 text-white" />
                  <span>{isAr ? "محادثة فورية على واتساب" : "Chat on WhatsApp"}</span>
                </WhatsAppLink>
              </div>

              {/* Phone & Office Location */}
              <div className="space-y-4 pt-2 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-muted block">{isAr ? "الهاتف المباشر" : "Direct Phone"}</span>
                    <a href={`tel:${brand.phoneRaw}`} className="tabular-nums text-sm font-semibold text-main hover:text-brand" dir="ltr">
                      {brand.phoneFormatted}
                    </a>
                  </div>
                </div>

                <div>
                  <span className="text-xs text-muted block">{isAr ? "ساعات العمل" : "Working Hours"}</span>
                  <span className="text-sm text-secondary">
                    {isAr ? "السبت - الخميس: 9:00 ص - 7:00 م" : "Sat - Thu: 9:00 AM - 7:00 PM"}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-muted block">{isAr ? "الموقع" : "Location"}</span>
                    <span className="text-sm text-secondary">
                      {isAr ? "القاهرة، جمهورية مصر العربية" : "Cairo, Egypt"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
