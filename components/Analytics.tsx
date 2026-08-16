"use client";

import Script from "next/script";
import { SITE } from "@/lib/site";

/**
 * Google Analytics 4 tag.
 * TODO: Replace SITE.gaMeasurementId with the real GA4 measurement ID
 * (G-XXXXXXX) before launch.
 */
export default function Analytics() {
  const id = SITE.gaMeasurementId;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${id}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
