"use client";

import Image from "next/image";
import { useLanguage, COPY } from "@/lib/i18n";

interface InteriorUpgradesSectionProps {
  onOpenGallery: (category?: string) => void;
}

export default function InteriorUpgradesSection({ onOpenGallery }: InteriorUpgradesSectionProps) {
  const { lang } = useLanguage();
  const t = COPY[lang].upgrades;

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-center text-navy-900 tracking-tight mb-12">
          {t.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.items.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col cursor-pointer group"
              onClick={() => onOpenGallery(item.category)}
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-sm border border-slate-200 mb-4">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif font-bold text-lg text-navy-900 mb-1.5 group-hover:text-terracotta-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
