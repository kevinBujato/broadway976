"use client";

import { useState } from "react";
import { ChevronDown, Gift, Sliders, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import {
  OfferBannerSettings,
  BeforeAfterSettings,
  FaqListSettings,
  RichTextSettings,
  SectionStyle,
} from "@/lib/landingConfig";
import { pickText, getHeadingSizeClass, getPaddingYClass } from "@/lib/landingHelpers";

export function OfferBannerModule({
  config,
  style,
}: {
  config: OfferBannerSettings;
  style: SectionStyle;
}) {
  const { lang } = useLanguage();
  const accent = style.accentColor || "#d95a32";

  return (
    <section
      className={getPaddingYClass(style.paddingY)}
      style={{
        backgroundColor: style.backgroundColor || "#0b1528",
        color: style.textColor || "#ffffff",
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div
          className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border"
          style={{
            backgroundColor: `${accent}22`,
            color: accent,
            borderColor: `${accent}55`,
          }}
        >
          <Gift className="w-3.5 h-3.5 mr-1.5" />
          {pickText(config.badge, lang)}
        </div>
        <h2 className={`${getHeadingSizeClass(style.headingSize)} font-serif font-bold tracking-tight mb-3`}>
          {pickText(config.heading, lang)}
        </h2>
        <p className="text-sm sm:text-base opacity-80 max-w-2xl mx-auto mb-6 leading-relaxed">
          {pickText(config.description, lang)}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#schedule-tour"
            className="inline-flex items-center px-6 py-3 rounded-lg text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition shadow-lg hover:opacity-95"
            style={{ backgroundColor: accent }}
          >
            {pickText(config.ctaLabel, lang)}
            <ArrowRight className="w-4 h-4 ml-2" />
          </a>
          {pickText(config.highlightAmount, lang) && (
            <span className="px-4 py-2 rounded-lg border border-white/20 text-xs font-bold uppercase tracking-wider opacity-90">
              {pickText(config.highlightAmount, lang)}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

export function BeforeAfterModule({
  config,
  style,
}: {
  config: BeforeAfterSettings;
  style: SectionStyle;
}) {
  const { lang } = useLanguage();
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section
      className={getPaddingYClass(style.paddingY)}
      style={{
        backgroundColor: style.backgroundColor || "#0f1d36",
        color: style.textColor || "#ffffff",
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className={`${getHeadingSizeClass(style.headingSize)} font-serif font-bold tracking-tight mb-2`}>
            {pickText(config.heading, lang)}
          </h2>
          <p className="text-sm opacity-75">{pickText(config.subheading, lang)}</p>
        </div>

        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border border-white/20 select-none bg-slate-950">
          <img
            src={config.afterImage || "/images/property/kitchen-main.jpg"}
            alt={pickText(config.afterLabel, lang)}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <span className="absolute top-3 right-3 bg-emerald-600/90 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
            {pickText(config.afterLabel, lang)}
          </span>

          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img
              src={config.beforeImage || "/images/property/living-room.jpg"}
              alt={pickText(config.beforeLabel, lang)}
              className="w-full h-full object-cover filter grayscale contrast-125 brightness-75"
            />
            <span className="absolute top-3 left-3 bg-rose-600/90 text-white text-xs font-bold px-3 py-1 rounded-full">
              {pickText(config.beforeLabel, lang)}
            </span>
          </div>

          <div
            className="absolute top-0 bottom-0 w-1 bg-white z-20 pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-navy-900 shadow-lg flex items-center justify-center">
              <Sliders className="w-4 h-4" />
            </div>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
            aria-label="Before and after comparison slider"
          />
        </div>
      </div>
    </section>
  );
}

export function FaqListModule({
  config,
  style,
}: {
  config: FaqListSettings;
  style: SectionStyle;
}) {
  const { lang } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      className={`${getPaddingYClass(style.paddingY)} border-t border-slate-100`}
      style={{
        backgroundColor: style.backgroundColor || "#faf8f5",
        color: style.textColor || "#0b1528",
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className={`${getHeadingSizeClass(style.headingSize)} font-serif font-bold tracking-tight mb-2`}>
            {pickText(config.heading, lang)}
          </h2>
          <p className="text-sm opacity-75">{pickText(config.subheading, lang)}</p>
        </div>

        <div className="space-y-3">
          {(config.items || []).map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.id || idx}
                className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden text-slate-800"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full py-4 px-5 text-left flex justify-between items-center gap-4"
                >
                  <span className="font-serif font-bold text-base text-navy-900">
                    {pickText(item.question, lang)}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {pickText(item.answer, lang)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function RichTextModule({
  config,
  style,
}: {
  config: RichTextSettings;
  style: SectionStyle;
}) {
  const { lang } = useLanguage();
  const accent = style.accentColor || "#d95a32";

  return (
    <section
      className={`${getPaddingYClass(style.paddingY)} border-t border-slate-100`}
      style={{
        backgroundColor: style.backgroundColor || "#ffffff",
        color: style.textColor || "#0b1528",
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {pickText(config.eyebrow, lang) && (
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-2"
            style={{ color: accent }}
          >
            {pickText(config.eyebrow, lang)}
          </span>
        )}
        <h2 className={`${getHeadingSizeClass(style.headingSize)} font-serif font-bold tracking-tight mb-4`}>
          {pickText(config.heading, lang)}
        </h2>
        <p className="text-sm sm:text-base opacity-80 leading-relaxed max-w-2xl mx-auto mb-6">
          {pickText(config.body, lang)}
        </p>
        {pickText(config.ctaLabel, lang) && (
          <a
            href={config.ctaHref || "#schedule-tour"}
            className="inline-flex items-center px-6 py-3 rounded-lg text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition shadow-md hover:opacity-95"
            style={{ backgroundColor: accent }}
          >
            {pickText(config.ctaLabel, lang)}
          </a>
        )}
      </div>
    </section>
  );
}
