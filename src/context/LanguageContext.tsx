"use client";

import React, { createContext, useContext } from "react";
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

  return (
    <LanguageContext.Provider value={{ locale, content }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
