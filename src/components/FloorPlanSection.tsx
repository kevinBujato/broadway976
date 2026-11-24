"use client";

import Image from "next/image";
import { Download, Train, GraduationCap, Utensils, TreePine } from "lucide-react";
import { useLanguage, COPY } from "@/lib/i18n";

export default function FloorPlanSection() {
  const { lang } = useLanguage();
  const t = COPY[lang].layout;

  return (
    <section className="py-16 sm:py-20 bg-cream-50 border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-center text-navy-900 tracking-tight mb-12">
          {t.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
          {/* Left: Open-Concept Dining & Living Room Layout Render */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm group">
            <Image
              src="/images/property/dining-room.jpg"
              alt={t.photoTitle}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-3 left-3 bg-navy-900/90 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md backdrop-blur-sm border border-white/20">
              {t.flowBadge}
            </div>
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
              <p className="text-sm font-bold font-serif">{t.photoTitle}</p>
              <p className="text-xs text-slate-200">{t.photoDesc}</p>
            </div>
          </div>

          {/* Right: Map with MBTA Subway, Schools, Parks, Restaurants */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-100 via-blue-50 to-slate-100 p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="bg-white/95 px-3 py-1.5 rounded-lg shadow-sm border border-slate-200 text-xs font-bold text-navy-900 flex items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-terracotta-500 mr-2"></span>
                  {t.propertyBadge}
                </div>
                <div className="bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                  {t.commuterBadge}
                </div>
              </div>

              {/* Transit & Amenities Pins */}
              <div className="grid grid-cols-2 gap-3 text-xs bg-white/90 backdrop-blur-sm p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center text-slate-800">
                  <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mr-2 shrink-0">
                    <Train className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="block font-bold text-navy-900">{t.pins.railTitle}</span>
                    <span className="text-[10px] text-slate-500">{t.pins.railDesc}</span>
                  </div>
                </div>

                <div className="flex items-center text-slate-800">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-2 shrink-0">
                    <TreePine className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="block font-bold text-navy-900">{t.pins.parksTitle}</span>
                    <span className="text-[10px] text-slate-500">{t.pins.parksDesc}</span>
                  </div>
                </div>

                <div className="flex items-center text-slate-800">
                  <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-2 shrink-0">
                    <GraduationCap className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="block font-bold text-navy-900">{t.pins.schoolsTitle}</span>
                    <span className="text-[10px] text-slate-500">{t.pins.schoolsDesc}</span>
                  </div>
                </div>

                <div className="flex items-center text-slate-800">
                  <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mr-2 shrink-0">
                    <Utensils className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="block font-bold text-navy-900">{t.pins.diningTitle}</span>
                    <span className="text-[10px] text-slate-500">{t.pins.diningDesc}</span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-500 font-medium bg-white/80 px-2 py-0.5 rounded">
                  {t.areaFooter}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center md:justify-end">
          <a
            href="/documents/976-Broadway-Floor-Plans.pdf"
            download
            className="inline-flex items-center px-6 py-3 rounded-lg bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition shadow-md"
          >
            <Download className="w-4 h-4 mr-2" />
            {t.downloadBtn}
          </a>
        </div>
      </div>
    </section>
  );
}
