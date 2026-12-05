"use client";

import type { CSSProperties } from "react";
import { Bed, Bath, Maximize2, Car, MapPin, CheckCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { SectionStyle, SpecsBarSettings, getDefaultSectionSettings } from "@/lib/landingConfig";
import { pickText } from "@/lib/landingHelpers";

interface QuickSpecsBarProps {
  config?: SpecsBarSettings;
  style?: SectionStyle;
}

const ICONS = {
  bed: Bed,
  bath: Bath,
  sqft: Maximize2,
  garage: Car,
  pin: MapPin,
  check: CheckCircle,
};

export default function QuickSpecsBar({ config, style }: QuickSpecsBarProps) {
  const { lang } = useLanguage();
  const defaults = getDefaultSectionSettings("specs_bar");
  const resolvedConfig = (config || defaults.settings) as SpecsBarSettings;
  const resolvedStyle = style || defaults.style;
  const items = resolvedConfig.items || [];
  const shouldMarquee = items.length > 2;
  const marqueeDuration = `${Math.max(10, items.length * 3.5)}s`;

  const renderMobileItem = (item: (typeof items)[number], key: string) => {
    const Icon = ICONS[item.icon] || CheckCircle;
    return (
      <div
        key={key}
        className="specs-marquee-item relative flex flex-col items-center justify-center space-y-1.5 px-3 text-center after:content-[''] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:h-7 after:w-px after:bg-current after:opacity-15"
      >
        <Icon className="w-5 h-5 opacity-80 stroke-[1.75] shrink-0" />
        <span className="font-sans font-medium text-xs tracking-wide whitespace-nowrap">
          {pickText(item.label, lang)}
        </span>
      </div>
    );
  };

  return (
    <div
      className="w-full py-5 px-0 sm:px-4"
      style={{
        backgroundColor: resolvedStyle.backgroundColor || "#0b1528",
        color: resolvedStyle.textColor || "#ffffff",
      }}
    >
      {/* Mobile (<640px): show 2 options at a time in a seamless infinite marquee */}
      <div className="sm:hidden">
        {!shouldMarquee ? (
          <div className="flex items-center justify-around px-4 gap-6">
            {items.map((item, index) => {
              const Icon = ICONS[item.icon] || CheckCircle;
              return (
                <div key={item.id || index} className="flex flex-col items-center justify-center space-y-1.5">
                  <Icon className="w-5 h-5 opacity-80 stroke-[1.75]" />
                  <span className="font-sans font-medium text-xs tracking-wide">
                    {pickText(item.label, lang)}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="specs-marquee-viewport">
            <div
              className="specs-marquee-track"
              style={{ "--marquee-duration": marqueeDuration } as CSSProperties}
            >
              <div className="flex shrink-0">
                {items.map((item, index) => renderMobileItem(item, String(item.id || index)))}
              </div>
              <div className="specs-marquee-clone flex shrink-0" aria-hidden="true">
                {items.map((item, index) => renderMobileItem(item, `clone-${item.id || index}`))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tablet & Desktop (>=640px): static horizontal row */}
      <div className="hidden sm:flex max-w-4xl mx-auto flex-wrap items-center justify-around gap-6 sm:gap-8">
        {items.map((item, index) => {
          const Icon = ICONS[item.icon] || CheckCircle;
          return (
            <div key={item.id || index} className="flex flex-col items-center justify-center space-y-1.5">
              <Icon className="w-5 h-5 opacity-80 stroke-[1.75]" />
              <span className="font-sans font-medium text-xs sm:text-sm tracking-wide">
                {pickText(item.label, lang)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
