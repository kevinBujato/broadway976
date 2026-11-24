"use client";

import { Bed, Bath, Maximize2, Car } from "lucide-react";
import { useLanguage, COPY } from "@/lib/i18n";

export default function QuickSpecsBar() {
  const { lang } = useLanguage();
  const t = COPY[lang].specs;

  const specs = [
    { icon: Bed, label: t.beds },
    { icon: Bath, label: t.baths },
    { icon: Maximize2, label: t.sqft },
    { icon: Car, label: t.garage },
  ];

  return (
    <div className="w-full bg-navy-900 text-white py-5 px-4">
      <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-around gap-6 sm:gap-8">
        {specs.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="flex flex-col items-center justify-center space-y-1.5">
              <Icon className="w-5 h-5 text-slate-300 stroke-[1.75]" />
              <span className="font-sans font-medium text-xs sm:text-sm text-slate-100 tracking-wide">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
