"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import { CalendarCheck, ArrowRight, Train, GraduationCap, Utensils, TreePine } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import {
  PropertyLayoutSettings,
  SectionStyle,
  getDefaultSectionSettings,
} from "@/lib/landingConfig";
import { pickText, getHeadingSizeClass, getPaddingYClass } from "@/lib/landingHelpers";

interface FloorPlanSectionProps {
  config?: PropertyLayoutSettings;
  style?: SectionStyle;
}

const PIN_STYLES = {
  rail: { Icon: Train, bg: "bg-orange-100 text-orange-600" },
  parks: { Icon: TreePine, bg: "bg-emerald-100 text-emerald-600" },
  schools: { Icon: GraduationCap, bg: "bg-blue-100 text-blue-600" },
  dining: { Icon: Utensils, bg: "bg-amber-100 text-amber-600" },
};

export default function FloorPlanSection({ config, style }: FloorPlanSectionProps) {
  const { lang } = useLanguage();
  const defaults = getDefaultSectionSettings("property_layout");
  const resolvedConfig = (config || defaults.settings) as PropertyLayoutSettings;
  const resolvedStyle = style || defaults.style;
  const accentColor = resolvedStyle.accentColor || "#d95a32";

  const fallbackCta =
    lang === "es"
      ? "Solicitar Detalles y Agendar Visita Privada"
      : "Get Full Property Details & Book a Tour";
  const ctaText = pickText(resolvedConfig.downloadBtnLabel, lang, fallbackCta);

  const handleScrollToLeadForm = (e: MouseEvent<HTMLAnchorElement>) => {
    const formContainer = document.getElementById("schedule-tour");
    if (!formContainer) return;
    e.preventDefault();
    formContainer.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => {
      const firstInput = formContainer.querySelector<HTMLInputElement>('input[name="fullName"]');
      firstInput?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <section
      className={`${getPaddingYClass(resolvedStyle.paddingY)} border-t border-slate-100`}
      style={{
        backgroundColor: resolvedStyle.backgroundColor || "#faf8f5",
        color: resolvedStyle.textColor || "#0b1528",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className={`${getHeadingSizeClass(
            resolvedStyle.headingSize
          )} font-serif font-bold text-center tracking-tight mb-8 sm:mb-12`}
          style={{ color: resolvedStyle.textColor || "#0b1528" }}
        >
          {pickText(resolvedConfig.heading, lang)}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch mb-8">
          {/* Left: Featured Interior Layout Render */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm group">
            <Image
              src={resolvedConfig.featuredImage || "/images/property/dining-room.jpg"}
              alt={pickText(resolvedConfig.photoTitle, lang)}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-3 left-3 bg-navy-900/90 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md backdrop-blur-sm border border-white/20">
              {pickText(resolvedConfig.flowBadge, lang)}
            </div>
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
              <p className="text-sm font-bold font-serif">{pickText(resolvedConfig.photoTitle, lang)}</p>
              <p className="text-xs text-slate-200">{pickText(resolvedConfig.photoDesc, lang)}</p>
            </div>
          </div>

          {/* Right: Map with Transit & Amenities */}
          <div className="rounded-2xl border border-slate-200 shadow-sm bg-gradient-to-br from-sky-100 via-blue-50 to-slate-100 p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="bg-white/95 px-3 py-1.5 rounded-lg shadow-sm border border-slate-200 text-xs font-bold text-navy-900 inline-flex items-center">
                <span
                  className="w-2.5 h-2.5 rounded-full mr-2 shrink-0"
                  style={{ backgroundColor: accentColor }}
                ></span>
                <span>{pickText(resolvedConfig.propertyBadge, lang)}</span>
              </div>
              <div className="bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm whitespace-nowrap">
                {pickText(resolvedConfig.commuterBadge, lang)}
              </div>
            </div>

            {/* Transit & Amenities Pins */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-3 text-xs bg-white/90 backdrop-blur-sm p-4 rounded-xl border border-slate-200 shadow-sm">
              {(resolvedConfig.pins || []).map((pin, idx) => {
                const pinMeta = PIN_STYLES[pin.icon] || PIN_STYLES.rail;
                const Icon = pinMeta.Icon;
                return (
                  <div key={pin.id || idx} className="flex items-start sm:items-center gap-3 sm:gap-2.5 text-slate-800">
                    <div
                      className={`w-8 h-8 sm:w-7 sm:h-7 rounded-full ${pinMeta.bg} flex items-center justify-center shrink-0`}
                    >
                      <Icon className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-bold text-xs text-navy-900 leading-snug">
                        {pickText(pin.title, lang)}
                      </span>
                      <span className="block text-[11px] sm:text-[10px] text-slate-500 leading-snug mt-0.5">
                        {pickText(pin.desc, lang)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-start sm:justify-end">
              <span className="text-[11px] sm:text-[10px] text-slate-600 font-medium bg-white/85 border border-slate-200/70 px-2.5 py-1 rounded-md">
                {pickText(resolvedConfig.areaFooter, lang)}
              </span>
            </div>
          </div>
        </div>

        {/* Lead Capture CTA Button */}
        <div className="flex justify-center md:justify-end">
          <a
            href="#schedule-tour"
            onClick={handleScrollToLeadForm}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-xl sm:rounded-lg text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition shadow-md hover:opacity-95 text-center group"
            style={{ backgroundColor: accentColor }}
          >
            <CalendarCheck className="w-4 h-4 shrink-0" />
            <span>{ctaText}</span>
            <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
