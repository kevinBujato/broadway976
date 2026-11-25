"use client";

import Image from "next/image";
import { Download, Train, GraduationCap, Utensils, TreePine } from "lucide-react";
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
          )} font-serif font-bold text-center tracking-tight mb-12`}
          style={{ color: resolvedStyle.textColor || "#0b1528" }}
        >
          {pickText(resolvedConfig.heading, lang)}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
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
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-100 via-blue-50 to-slate-100 p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="bg-white/95 px-3 py-1.5 rounded-lg shadow-sm border border-slate-200 text-xs font-bold text-navy-900 flex items-center">
                  <span
                    className="w-2.5 h-2.5 rounded-full mr-2"
                    style={{ backgroundColor: accentColor }}
                  ></span>
                  {pickText(resolvedConfig.propertyBadge, lang)}
                </div>
                <div className="bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                  {pickText(resolvedConfig.commuterBadge, lang)}
                </div>
              </div>

              {/* Transit & Amenities Pins */}
              <div className="grid grid-cols-2 gap-3 text-xs bg-white/90 backdrop-blur-sm p-4 rounded-xl border border-slate-200 shadow-sm">
                {(resolvedConfig.pins || []).map((pin, idx) => {
                  const pinMeta = PIN_STYLES[pin.icon] || PIN_STYLES.rail;
                  const Icon = pinMeta.Icon;
                  return (
                    <div key={pin.id || idx} className="flex items-center text-slate-800">
                      <div
                        className={`w-6 h-6 rounded-full ${pinMeta.bg} flex items-center justify-center mr-2 shrink-0`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className="block font-bold text-navy-900">{pickText(pin.title, lang)}</span>
                        <span className="text-[10px] text-slate-500">{pickText(pin.desc, lang)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-500 font-medium bg-white/80 px-2 py-0.5 rounded">
                  {pickText(resolvedConfig.areaFooter, lang)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center md:justify-end">
          <a
            href={resolvedConfig.pdfUrl || "/documents/976-Broadway-Floor-Plans.pdf"}
            download
            className="inline-flex items-center px-6 py-3 rounded-lg text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition shadow-md hover:opacity-95"
            style={{ backgroundColor: accentColor }}
          >
            <Download className="w-4 h-4 mr-2" />
            {pickText(resolvedConfig.downloadBtnLabel, lang)}
          </a>
        </div>
      </div>
    </section>
  );
}
