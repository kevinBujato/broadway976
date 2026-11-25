"use client";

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

  return (
    <div
      className="w-full py-5 px-4"
      style={{
        backgroundColor: resolvedStyle.backgroundColor || "#0b1528",
        color: resolvedStyle.textColor || "#ffffff",
      }}
    >
      <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-around gap-6 sm:gap-8">
        {(resolvedConfig.items || []).map((item, index) => {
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
