"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { GTM_ID, isValidGtmId } from "@/lib/gtm";

export default function GoogleTagManager() {
  const pathname = usePathname();

  if (!isValidGtmId(GTM_ID) || pathname?.startsWith("/admin")) {
    return null;
  }

  const initScript = `(function(w,d,s,l,i){if(w.__gtmLoaded===i){return;}if(w.location&&new URLSearchParams(w.location.search).get('preview')==='builder'){return;}w.__gtmLoaded=i;w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;if(f&&f.parentNode){f.parentNode.insertBefore(j,f);}else{d.head.appendChild(j);}})(window,document,'script','dataLayer','${GTM_ID}');`;

  return (
    <>
      <Script
        id="gtm-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: initScript }}
      />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
    </>
  );
}
