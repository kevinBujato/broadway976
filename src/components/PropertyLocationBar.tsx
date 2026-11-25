"use client";

import { useState, useEffect } from "react";
import { MapPin, ExternalLink, Navigation, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

interface PropertyLocationBarProps {
  address?: string;
  accentColor?: string;
}

export default function PropertyLocationBar({
  address = "976 Broadway, Haverhill, MA 01832",
  accentColor = "#d95a32",
}: PropertyLocationBarProps) {
  const { lang } = useLanguage();
  const es = lang === "es";
  const [mapOpen, setMapOpen] = useState(false);

  useEffect(() => {
    if (!mapOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMapOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mapOpen]);

  const encodedAddress = encodeURIComponent(address);
  const embedUrl = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;

  return (
    <>
      <button
        type="button"
        onClick={() => setMapOpen(true)}
        className="w-full text-left rounded-xl border border-slate-200 bg-slate-50/90 hover:bg-white hover:border-slate-300 px-4 py-3 shadow-xs transition flex items-center justify-between gap-3 group"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition"
            style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
          >
            <MapPin className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {es ? "Ubicación de la propiedad" : "Property Location"}
            </span>
            <span className="block text-xs sm:text-sm font-semibold text-[#0b1528] truncate">
              {address}
            </span>
          </div>
        </div>

        <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white border border-slate-200 group-hover:border-slate-300 text-xs font-semibold text-[#0b1528] shrink-0 shadow-2xs transition">
          {es ? "Ver Mapa" : "View Map"}
          <ExternalLink className="w-3 h-3 ml-1.5 text-slate-500" />
        </span>
      </button>

      {mapOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setMapOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={address}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-3xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
                >
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif font-bold text-base sm:text-lg text-[#0b1528] truncate">
                    {address}
                  </h3>
                  <p className="text-xs text-slate-500 truncate">
                    {es
                      ? "Ubicación exacta en Google Maps • Haverhill, Massachusetts"
                      : "Exact Google Maps location • Haverhill, Massachusetts"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMapOpen(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
                aria-label={es ? "Cerrar mapa" : "Close map"}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Embedded Google Map */}
            <div className="w-full h-[360px] sm:h-[430px] bg-slate-100">
              <iframe
                src={embedUrl}
                title={`Google Maps - ${address}`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            {/* Footer Actions */}
            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs text-slate-600">
                {es
                  ? "A pocos minutos del tren MBTA Commuter Rail, I-495 y centro."
                  : "Minutes from MBTA Commuter Rail, I-495, and downtown."}
              </span>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-white text-xs font-bold shadow-xs transition hover:opacity-95"
                style={{ backgroundColor: accentColor }}
              >
                <Navigation className="w-3.5 h-3.5 mr-1.5" />
                {es ? "Abrir en Google Maps" : "Open in Google Maps"}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
