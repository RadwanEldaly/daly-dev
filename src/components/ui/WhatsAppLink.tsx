"use client";

import React from "react";
import { trackCustomEvent } from "@/components/analytics/Analytics";

export type WhatsAppSource =
  | "hero"
  | "pricing_card"
  | "pricing_page"
  | "final_cta"
  | "floating"
  | "footer"
  | "contact_form_success"
  | "contact_sidebar"
  | "services"
  | "portfolio_card"
  | "systems"
  | "speed_audit"
  | "not_found_ar"
  | "not_found_en"
  | "error_ar"
  | "error_en";

interface WhatsAppLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  source: WhatsAppSource;
  plan?: string;
  children: React.ReactNode;
  className?: string;
}

export function WhatsAppLink({
  href,
  source,
  plan,
  children,
  className,
  onClick,
  ...props
}: WhatsAppLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Track Contact standard event and custom dataLayer push
    trackCustomEvent("Contact", {
      channel: "whatsapp",
      source,
      ...(plan ? { plan } : {}),
    });

    // Push dataLayer event whatsapp_click
    const win = window as Window & { dataLayer?: Record<string, unknown>[] };
    if (typeof window !== "undefined" && Array.isArray(win.dataLayer)) {
      win.dataLayer.push({
        event: "whatsapp_click",
        whatsapp_source: source,
        ...(plan ? { plan } : {}),
      });
    }

    if (onClick) {
      onClick(e);
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={handleClick}
      {...props}
    >
      {children}
    </a>
  );
}
