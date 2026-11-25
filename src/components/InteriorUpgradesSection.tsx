"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import {
  InteriorUpgradesSettings,
  SectionStyle,
  getDefaultSectionSettings,
} from "@/lib/landingConfig";
import { pickText, getHeadingSizeClass, getPaddingYClass } from "@/lib/landingHelpers";

interface InteriorUpgradesSectionProps {
  onOpenGallery: (category?: string) => void;
  config?: InteriorUpgradesSettings;
  style?: SectionStyle;
}

export default function InteriorUpgradesSection({
  onOpenGallery,
  config,
  style,
}: InteriorUpgradesSectionProps) {
  const { lang } = useLanguage();
  const defaults = getDefaultSectionSettings("interior_upgrades");
  const resolvedConfig = (config || defaults.settings) as InteriorUpgradesSettings;
  const resolvedStyle = style || defaults.style;

  const colsClass =
    resolvedConfig.columns === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-3";

  return (
    <section
      className={getPaddingYClass(resolvedStyle.paddingY)}
      style={{
        backgroundColor: resolvedStyle.backgroundColor || "#ffffff",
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

        <div className={`grid ${colsClass} gap-8`}>
          {(resolvedConfig.items || []).map((item, idx) => (
            <div
              key={item.id || idx}
              className="flex flex-col cursor-pointer group"
              onClick={() => onOpenGallery(item.category)}
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-sm border border-slate-200 mb-4">
                <Image
                  src={item.image || "/images/property/kitchen-main.jpg"}
                  alt={pickText(item.title, lang)}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3
                className="font-serif font-bold text-lg mb-1.5 transition-colors"
                style={{ color: resolvedStyle.textColor || "#0b1528" }}
              >
                {pickText(item.title, lang)}
              </h3>
              <p className="text-xs sm:text-sm opacity-80 leading-relaxed">
                {pickText(item.desc, lang)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
