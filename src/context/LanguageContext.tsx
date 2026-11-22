"use client";

import React, { createContext, useContext, useEffect } from "react";
import { Locale, SiteContentData, getSiteContent } from "@/content/site";

interface LanguageContextType {
  locale: Locale;
  content: SiteContentData;
}

const LanguageContext = createContext<LanguageContextType>({
  locale: "ar",
  content: getSiteContent("ar"),
});

export function LanguageProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const content = getSiteContent(locale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    if (locale === "ar") {
      document.documentElement.classList.add("locale-ar");
      document.documentElement.classList.remove("locale-en");
    } else {
      document.documentElement.classList.add("locale-en");
      document.documentElement.classList.remove("locale-ar");
    }
  }, [locale]);

  return (
    <LanguageContext.Provider value={{ locale, content }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
