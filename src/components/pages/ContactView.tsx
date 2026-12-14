"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Phone, MapPin, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getFormBudgetOptions } from "@/content/pricing";
import { FadeIn } from "@/components/ui/FadeIn";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";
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
    { value: "صفحة هبوط", label: "صفحة هبوط مركّزة لمنتج أو خدمة" },
    { value: "نظام إداري أو لوحة تحكم مخصصة", label: "نظام مبيعات ومخزون أو لوحة تحكم مخصصة" },
  ],
  en: [
    { value: "Online Store", label: "Custom E-Commerce Store (Next.js / Shopify)" },
    { value: "Corporate Website", label: "Company or Clinic Website" },
    { value: "Landing Page", label: "Focused Landing Page" },
    { value: "Custom System & Dashboard", label: "Custom Business System & Dashboard" },
  ],
};

export function ContactView() {
  const { content, locale } = useLanguage();
  const { brand, contactPage } = content;
  const isAr = locale === "ar";
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    whatsapp?: string;
    email?: string;
    message?: string;
  }>({});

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
    ? `السلام عليكم فريق Daly Dev، اسمي ${name || "..."} وحابب أستفسر عن ${projectType}، الميزانية المقترحة: ${budget}.${message ? `\nتفاصيل: ${message}` : ""}`
    : `Hello Daly Dev team, my name is ${name || "..."} and I'm inquiring about ${projectType}, proposed budget: ${budget}.${message ? `\nNotes: ${message}` : ""}`;

  const fallbackWhatsAppUrl = buildWhatsAppUrl(generatedWhatsAppMsg);

  const focusField = (fieldId: string) => {
    const el = document.getElementById(fieldId);
    if (el) el.focus();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});
    const formData = new FormData(e.currentTarget);

    // Client-side preflight matching server rules so focus and ARIA alerts work without native popups
    const trimmedName = name.trim();
    if (!trimmedName || trimmedName.length < 2 || trimmedName.length > 80) {
      setFieldErrors({
        name: isAr
          ? "يرجى كتابة اسمك الكريم (من 2 إلى 80 حرفاً)."
          : "Please enter your name (2–80 characters).",
      });
      focusField("contact-name");
      return;
    }

    const cleanPhone = whatsapp.trim().replace(/[\s\-\+\(\)]/g, "");
    if (!cleanPhone || !/^(?:20|0)?1[0125]\d{8}$/.test(cleanPhone)) {
      setFieldErrors({
        whatsapp: isAr
          ? "يرجى إدخال رقم هاتف أو واتساب مصري صحيح (مثال: 01012345678)."
          : "Please enter a valid Egyptian mobile number (e.g. 01012345678).",
      });
      focusField("contact-whatsapp");
      return;
    }

    const trimmedEmail = email.trim();
    if (trimmedEmail && (trimmedEmail.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail))) {
      setFieldErrors({
        email: isAr
          ? "يرجى إدخال بريد إلكتروني صحيح أو تركه فارغاً."
          : "Please enter a valid email address or leave it blank.",
      });
      focusField("contact-email");
      return;
    }

    if (message.trim().length > 2000) {
      setFieldErrors({
        message: isAr
          ? "الرسالة طويلة جداً (الحد الأقصى 2000 حرف)."
          : "Message is too long (maximum 2000 characters).",
      });
      focusField("contact-message");
      return;
    }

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
            focusField("contact-whatsapp");
          } else if (res.field === "name") {
            setFieldErrors({
              name: isAr
                ? "يرجى كتابة اسمك الكريم (من 2 إلى 80 حرفاً)."
                : "Please enter your name (2–80 characters).",
            });
            focusField("contact-name");
          } else if (res.field === "email") {
            setFieldErrors({
              email: isAr
                ? "يرجى إدخال بريد إلكتروني صحيح أو تركه فارغاً."
                : "Please enter a valid email address or leave it blank.",
            });
            focusField("contact-email");
          } else if (res.field === "message") {
            setFieldErrors({
              message: isAr
                ? "الرسالة طويلة جداً (الحد الأقصى 2000 حرف)."
                : "Message is too long (maximum 2000 characters).",
            });
            focusField("contact-message");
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
                <p className="text-sm font-medium text-secondary mb-2">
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
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <Button
                      variant="whatsapp"
                      size="md"
                      href={fallbackWhatsAppUrl}
                      whatsAppSource="contact_form_success"
                      className="w-full sm:w-auto"
                    >
                      {isAr ? "أو تحدث معنا فوراً على واتساب" : "Or Chat Directly on WhatsApp"}
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      size="md"
                      onClick={() => {
                        setSubmitted(false);
                        setErrorMessage("");
                      }}
                      className="w-full sm:w-auto"
                    >
                      {isAr ? "إرسال طلب آخر" : "Send Another Inquiry"}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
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
                      className="p-4 rounded-xl bg-red-500/10 border border-red-500/25 text-start space-y-2.5"
                    >
                      <p className="text-sm font-semibold text-[#991B1B]">
                        {errorMessage}
                      </p>
                      <div>
                        <Button
                          variant="whatsapp"
                          size="sm"
                          href={fallbackWhatsAppUrl}
                          whatsAppSource="contact_sidebar"
                        >
                          {isAr ? "إرسال الطلب عبر واتساب مباشرة" : "Send Directly via WhatsApp"}
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Name & WhatsApp Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="text-sm font-bold text-main block mb-1.5">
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
                        className="w-full h-11 px-3.5 rounded-[var(--radius-input)] bg-surface-2 border border-border text-sm text-main placeholder:text-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand"
                      />
                      {fieldErrors.name && (
                        <p id="name-error" role="alert" className="text-sm text-[#991B1B] mt-1.5 font-medium">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-whatsapp" className="text-sm font-bold text-main block mb-1.5">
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
                        className="w-full h-11 px-3.5 rounded-[var(--radius-input)] bg-surface-2 border border-border text-sm text-main placeholder:text-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand tabular-nums"
                      />
                      {fieldErrors.whatsapp && (
                        <p id="whatsapp-error" role="alert" className="text-sm text-[#991B1B] mt-1.5 font-medium">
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
                      <p id="email-error" role="alert" className="text-sm text-[#991B1B] mt-1.5 font-medium">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  {/* Project Type */}
                  <div>
                    <label htmlFor="contact-project-type" className="text-sm font-bold text-main block mb-1.5">
                      {isAr ? "نوع المشروع المطلوب" : "Project Type"}
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-[var(--radius-input)] bg-surface-2 border border-border text-sm text-main focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand"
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
                    <label htmlFor="contact-budget" className="text-sm font-bold text-main block mb-1.5">
                      {isAr ? "الميزانية التقديرية" : "Estimated Budget"}
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-[var(--radius-input)] bg-surface-2 border border-border text-sm text-main focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand"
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
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label htmlFor="contact-message" className="text-sm font-bold text-main block">
                        {isAr ? "ملاحظات أو روابط مراجع" : "Project Notes or References"}
                      </label>
                      <span className="text-sm tabular-nums text-muted" dir="ltr">
                        {message.length} / 2000
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      maxLength={2000}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (fieldErrors.message) setFieldErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={fieldErrors.message ? "message-error" : "message-hint"}
                      placeholder={isAr ? "اشرح فكرتك باختصار، وما هي أهم أهدافك من الموقع..." : "Briefly describe your vision and key objectives..."}
                      className="w-full p-3.5 rounded-[var(--radius-input)] bg-surface-2 border border-border text-sm text-main placeholder:text-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand"
                    />
                    <p id="message-hint" className="text-sm text-muted mt-1.5">
                      {isAr
                        ? "كلما كان الوصف أوضح، أمكننا تحديد النطاق والتكلفة بدقة في الرد الأول."
                        : "Sharing your goals or reference links helps us scope timeline and estimate faster."}
                    </p>
                    {fieldErrors.message && (
                      <p id="message-error" role="alert" className="text-sm text-[#991B1B] mt-1.5 font-medium">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button + Privacy Note */}
                  <div className="space-y-3">
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      fullWidth
                      loading={isPending}
                    >
                      {isPending
                        ? (isAr ? "جاري الإرسال..." : "Sending...")
                        : (isAr ? "إرسال طلب المشروع" : "Submit Inquiry")}
                    </Button>

                    <p className="text-sm text-muted text-center">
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
                <div className="flex items-center gap-2 text-[#166534] font-bold text-sm">
                  <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
                  <span>{contactPage.chatPrompt}</span>
                </div>
                <p className="text-sm text-secondary leading-relaxed">
                  {isAr
                    ? "تواصل مباشر عبر واتساب لمناقشة متطلبات مشروعك."
                    : "Message us directly on WhatsApp to discuss your project requirements."}
                </p>
                <Button
                  variant="whatsapp"
                  size="md"
                  fullWidth
                  href={buildWhatsAppUrl(isAr ? "السلام عليكم، حابب أستفسر عن تطوير موقع مع Daly Dev." : "Hello, I'd like to consult about web development.")}
                  whatsAppSource="contact_sidebar"
                  className="mt-2"
                >
                  {isAr ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
                </Button>
              </div>

              {/* Phone & Office Location */}
              <div className="space-y-4 pt-2 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <div>
                    <span className="text-sm text-muted block">{isAr ? "الهاتف المباشر" : "Direct Phone"}</span>
                    <a href={`tel:${brand.phoneRaw}`} className="tabular-nums text-sm font-semibold text-main hover:text-brand" dir="ltr">
                      {brand.phoneFormatted}
                    </a>
                  </div>
                </div>

                <div>
                  <span className="text-sm text-muted block">{isAr ? "ساعات العمل" : "Working Hours"}</span>
                  <span className="text-sm text-secondary">
                    {contactPage.workingHoursValue}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <div>
                    <span className="text-sm text-muted block">{isAr ? "الموقع" : "Location"}</span>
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
