"use client";

import Link from "next/link";
import { useLanguage, COPY } from "@/lib/i18n";
import { DEFAULT_LANDING_CONFIG, FooterConfig } from "@/lib/landingConfig";
import { pickText } from "@/lib/landingHelpers";

interface FooterProps {
  config?: FooterConfig;
}

export default function Footer({ config = DEFAULT_LANDING_CONFIG.footer }: FooterProps) {
  const { lang } = useLanguage();
  const t = COPY[lang].footer;

  return (
    <footer
      className="w-full py-10 px-4 sm:px-8 border-t border-slate-800"
      style={{
        backgroundColor: config.backgroundColor || "#0b1528",
        color: config.textColor || "#94a3b8",
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-left max-w-3xl space-y-2">
          <p className="text-[11px] leading-relaxed opacity-90">
            <strong className="text-white">{config.brand || t.brand}</strong>{" "}
            {pickText(config.legal, lang, t.legal)}
          </p>
          <div className="flex space-x-4 text-[11px] opacity-80 pt-1">
            <span className="hover:text-white cursor-pointer">
              {pickText(config.privacyLabel, lang, t.privacy)}
            </span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">
              {pickText(config.termsLabel, lang, t.terms)}
            </span>
            {config.showAdminLink !== false && (
              <>
                <span>•</span>
                <Link href="/admin" className="hover:text-white underline">
                  {t.admin}
                </Link>
              </>
            )}
          </div>
        </div>

        {config.showEqualHousing !== false && (
          <div className="flex items-center space-x-2 shrink-0 text-white">
            <svg
              className="w-10 h-10 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-label="Equal Housing Opportunity"
            >
              <title>Equal Housing Opportunity</title>
              <path d="M12 2L2 9.5V21h7v-6h6v6h7V9.5L12 2zm0 3.3l5.5 4.125V18.5h-2v-6H8.5v6h-2V9.425L12 5.3z" />
            </svg>
            <span className="text-[10px] text-slate-300 font-bold uppercase tracking-wider block">
              {t.equal}
              <br />
              {t.opportunity}
            </span>
          </div>
        )}
      </div>
    </footer>
  );
}
