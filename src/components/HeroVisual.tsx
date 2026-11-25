"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Sun, Moon } from "lucide-react";
import { useLanguage, COPY } from "@/lib/i18n";

interface HeroVisualProps {
  onOpenGallery: (category?: string) => void;
  dayImage?: string;
  twilightImage?: string;
  showDayTwilightToggle?: boolean;
  virtualTourLabel?: string;
}

export default function HeroVisual({
  onOpenGallery,
  dayImage = "/images/property/hero-daylight.jpg",
  twilightImage = "/images/property/hero-twilight.jpg",
  showDayTwilightToggle = true,
  virtualTourLabel,
}: HeroVisualProps) {
  const [viewMode, setViewMode] = useState<"day" | "twilight">("day");
  const { lang } = useLanguage();
  const t = COPY[lang].heroVisual;
  const tourText = virtualTourLabel || t.virtualTour;

  return (
    <div className="relative w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group aspect-[4/3] sm:aspect-[16/12]">
      {/* Daylight Image */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
          viewMode === "day" ? "opacity-100 z-10" : "opacity-0 z-0"
        }`}
      >
        <Image
          src={dayImage || "/images/property/hero-daylight.jpg"}
          alt="976 Broadway Boston Turnkey Home"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center group-hover:scale-102 transition-transform duration-500"
        />
      </div>

      {/* Twilight Image */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
          viewMode === "twilight" ? "opacity-100 z-10" : "opacity-0 z-0"
        }`}
      >
        <Image
          src={twilightImage || "/images/property/hero-twilight.jpg"}
          alt="976 Broadway Boston Turnkey Home Twilight"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center group-hover:scale-102 transition-transform duration-500"
        />
      </div>

      {/* Day / Twilight toggle */}
      {showDayTwilightToggle && (
        <div className="absolute top-3 right-3 z-20">
          <div className="inline-flex p-0.5 bg-black/60 backdrop-blur-sm rounded-full border border-white/20">
            <button
              type="button"
              onClick={() => setViewMode("day")}
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold transition ${
                viewMode === "day"
                  ? "bg-white text-navy-900"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Sun className="w-3 h-3 inline mr-1 text-amber-500" /> {t.day}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("twilight")}
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold transition ${
                viewMode === "twilight"
                  ? "bg-navy-900 text-white"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Moon className="w-3 h-3 inline mr-1 text-indigo-400" /> {t.twilight}
            </button>
          </div>
        </div>
      )}

      {/* Virtual Tour Play Button overlay */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-4">
        <button
          type="button"
          onClick={() => onOpenGallery("all")}
          className="group/btn flex flex-col items-center justify-center space-y-2 hover:scale-105 transition-transform"
          aria-label={tourText}
        >
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/95 text-navy-900 shadow-2xl flex items-center justify-center group-hover/btn:bg-white transition">
            <Play className="w-6 h-6 sm:w-7 sm:h-7 ml-1 fill-navy-900 text-navy-900" />
          </div>
          <div className="bg-navy-900/90 text-white text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-md shadow-lg border border-white/20 backdrop-blur-sm">
            {tourText}
          </div>
        </button>
      </div>
    </div>
  );
}
