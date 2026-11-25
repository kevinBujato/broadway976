"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { useLanguage, COPY } from "@/lib/i18n";
import { DEFAULT_LANDING_CONFIG, HeaderConfig } from "@/lib/landingConfig";

function UsFlagIcon() {
  return (
    <svg className="w-5 h-3.5 rounded-[2px] shadow-xs shrink-0" viewBox="0 0 60 36" aria-hidden="true">
      <rect width="60" height="36" fill="#B22234" />
      <rect y="5.5" width="60" height="2.8" fill="#FFFFFF" />
      <rect y="11" width="60" height="2.8" fill="#FFFFFF" />
      <rect y="16.5" width="60" height="2.8" fill="#FFFFFF" />
      <rect y="22" width="60" height="2.8" fill="#FFFFFF" />
      <rect y="27.5" width="60" height="2.8" fill="#FFFFFF" />
      <rect y="33" width="60" height="3" fill="#FFFFFF" />
      <rect width="26" height="19.3" fill="#3C3B6E" />
      <g fill="#FFFFFF">
        <circle cx="5" cy="4.5" r="1.1" />
        <circle cx="13" cy="4.5" r="1.1" />
        <circle cx="21" cy="4.5" r="1.1" />
        <circle cx="9" cy="9.5" r="1.1" />
        <circle cx="17" cy="9.5" r="1.1" />
        <circle cx="5" cy="14.5" r="1.1" />
        <circle cx="13" cy="14.5" r="1.1" />
        <circle cx="21" cy="14.5" r="1.1" />
      </g>
    </svg>
  );
}

function SpainFlagIcon() {
  return (
    <svg className="w-5 h-3.5 rounded-[2px] shadow-xs shrink-0" viewBox="0 0 60 36" aria-hidden="true">
      <rect width="60" height="36" fill="#AA151B" />
      <rect y="9" width="60" height="18" fill="#F1BF00" />
      <rect x="13" y="13" width="5" height="9" rx="1.5" fill="#AA151B" opacity="0.85" />
    </svg>
  );
}

interface HeaderProps {
  config?: HeaderConfig;
  accentColor?: string;
}

export default function Header({
  config = DEFAULT_LANDING_CONFIG.header,
  accentColor = DEFAULT_LANDING_CONFIG.theme.accentColor,
}: HeaderProps) {
  const { lang, setLang } = useLanguage();
  const t = COPY[lang].header;
  const telHref = `tel:${(config.phone || "6173889697").replace(/\D/g, "")}`;

  return (
    <header
      className={`w-full border-b border-slate-100 py-4 px-4 sm:px-8 z-40 ${
        config.sticky ? "sticky top-0" : "relative"
      }`}
      style={{ backgroundColor: config.backgroundColor || "#ffffff", color: config.textColor || "#0b1528" }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        {/* Left: Brand */}
        <Link href="/" className="group shrink-0">
          <span
            className="block font-serif font-black text-xl sm:text-2xl tracking-tight leading-none"
            style={{ color: config.textColor || "#0b1528" }}
          >
            {config.brandTop || t.brandTop}
          </span>
          <span className="block text-[10px] sm:text-[11px] font-sans font-bold tracking-[0.25em] opacity-65 uppercase mt-0.5">
            {config.brandSub || t.brandSub}
          </span>
        </Link>

        {/* Right: Language Switcher (USA / Spain Flags) + Phone + Equal Housing */}
        <div className="flex items-center space-x-3 sm:space-x-5">
          {config.showLanguageSwitcher !== false && (
            <div
              className="inline-flex items-center p-0.5 rounded-full bg-slate-100 border border-slate-200 shadow-xs"
              role="group"
              aria-label="Language selector"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                title={t.switchEn}
                aria-label={t.switchEn}
                aria-pressed={lang === "en"}
                className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold transition ${
                  lang === "en"
                    ? "bg-white text-navy-900 shadow-sm ring-1 ring-slate-200"
                    : "text-slate-500 hover:text-navy-900"
                }`}
              >
                <UsFlagIcon />
                <span>EN</span>
              </button>
              <button
                type="button"
                onClick={() => setLang("es")}
                title={t.switchEs}
                aria-label={t.switchEs}
                aria-pressed={lang === "es"}
                className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold transition ${
                  lang === "es"
                    ? "bg-white text-navy-900 shadow-sm ring-1 ring-slate-200"
                    : "text-slate-500 hover:text-navy-900"
                }`}
              >
                <SpainFlagIcon />
                <span>ES</span>
              </button>
            </div>
          )}

          <a
            href={telHref}
            className="flex items-center font-bold text-xs sm:text-base transition whitespace-nowrap hover:opacity-80"
            style={{ color: config.textColor || "#0b1528" }}
          >
            <Phone className="w-4 h-4 mr-1.5 sm:mr-2 shrink-0" style={{ color: accentColor, fill: accentColor }} />
            <span className="hidden xs:inline sm:inline">{config.phone || "(617) 388-9697"}</span>
          </a>

          {config.showEqualHousing !== false && (
            <div className="hidden sm:flex items-center" title={t.equalHousing} style={{ color: config.textColor || "#0b1528" }}>
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 9.5V21h7v-6h6v6h7V9.5L12 2zm0 3.3l5.5 4.125V18.5h-2v-6H8.5v6h-2V9.425L12 5.3z" />
              </svg>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
