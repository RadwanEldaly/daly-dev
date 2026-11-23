"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

export function trackCustomEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  // Google Analytics & Google Ads
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (typeof (window as any).gtag === "function") {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).gtag("event", eventName, params);
  }

  // Meta Pixel
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (typeof (window as any).fbq === "function") {
    const standardEvents = [
      "PageView",
      "Lead",
      "Contact",
      "ViewContent",
      "Search",
      "InitiateCheckout",
      "CompleteRegistration",
    ];
    if (standardEvents.includes(eventName)) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).fbq("track", eventName, params);
    } else {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).fbq("trackCustom", eventName, params);
    }
  }
}

function MetaPixelRouteTracker() {
  const pathname = usePathname();

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (typeof window !== "undefined" && typeof (window as any).fbq === "function") {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).fbq("track", "PageView");
    }
  }, [pathname]);

  return null;
}

export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID || "1790569415498833";
  const gadsId = process.env.NEXT_PUBLIC_GADS_ID;

  if (!gaId && !metaPixelId && !gadsId) {
    return null;
  }

  return (
    <>
      {/* Google Analytics 4 */}
      {gaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}', {
                page_path: window.location.pathname,
              });
            `}
          </Script>
        </>
      ) : null}

      {/* Google Ads Tag */}
      {gadsId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gadsId}`}
            strategy="afterInteractive"
          />
          <Script id="google-ads" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gadsId}');
            `}
          </Script>
        </>
      ) : null}

      {/* Meta Pixel */}
      {metaPixelId ? (
        <>
          <MetaPixelRouteTracker />
          <Script id="meta-pixel" strategy="afterInteractive">
            {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${metaPixelId}');
              fbq('track', 'PageView');
            `}
          </Script>
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        </>
      ) : null}
    </>
  );
}
