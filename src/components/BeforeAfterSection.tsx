"use client";

import { useState } from "react";
import Image from "next/image";
import { Sliders, XCircle, CheckCircle, ArrowRightLeft, Sparkles, ShieldCheck } from "lucide-react";

export default function BeforeAfterSection() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeTab, setActiveTab] = useState<"slider" | "breakdown">("slider");

  const handleSliderMove = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section id="before-after" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-amber-400/10 text-amber-400 text-xs font-bold uppercase tracking-widest mb-3 border border-amber-400/20">
            <ArrowRightLeft className="w-3.5 h-3.5 mr-1.5" />
            Visual Results Comparison
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Aging Boston Resale vs. 976 Broadway Turnkey
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Why spend \$100K+ and months of contractor headaches renovating an old house when you can move into a brand new, energy-efficient colonial with a 6-month full builder guarantee?
          </p>

          {/* Toggle View Mode */}
          <div className="inline-flex mt-6 p-1 bg-slate-800 rounded-lg border border-slate-700">
            <button
              type="button"
              onClick={() => setActiveTab("slider")}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold transition ${
                activeTab === "slider"
                  ? "bg-terracotta-500 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Interactive Visual Slider
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("breakdown")}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold transition ${
                activeTab === "breakdown"
                  ? "bg-terracotta-500 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Detailed Cost &amp; Quality Breakdown
            </button>
          </div>
        </div>

        {activeTab === "slider" ? (
          <div className="max-w-4xl mx-auto">
            {/* Visual Slider Container */}
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border-2 border-slate-700 select-none bg-slate-950">
              {/* "After" Image (976 Broadway Chef's Kitchen / Finished Home) */}
              <div className="absolute inset-0">
                <Image
                  src="/images/property/kitchen-main.jpg"
                  alt="976 Broadway Finished Luxury Kitchen"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 bg-emerald-600/90 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm border border-emerald-400/30 flex items-center">
                  <Sparkles className="w-3.5 h-3.5 mr-1" />
                  AFTER: 976 Broadway Turnkey
                </div>
                <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-3 py-1.5 rounded-lg backdrop-blur-sm hidden sm:block">
                  Quartz Island • Shaker Cabinets • Zero Repairs Needed
                </div>
              </div>

              {/* "Before" Outdated Resale Overlay (Simulated typical 1960s Boston dark cramped kitchen) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <div className="relative w-full h-full bg-amber-950/90 filter saturate-50 contrast-125 sepia-[.30]">
                  <Image
                    src="/images/property/living-room.jpg"
                    alt="Typical Old Resale Outdated Home"
                    fill
                    className="object-cover filter grayscale contrast-150 brightness-75 blur-[0.4px]"
                  />
                  <div className="absolute inset-0 bg-yellow-950/40 mix-blend-multiply"></div>
                  <div className="absolute top-4 left-4 bg-rose-600/90 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm border border-rose-400/30 flex items-center">
                    <XCircle className="w-3.5 h-3.5 mr-1" />
                    BEFORE: Typical 1970s Boston Resale
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black/70 text-white text-xs px-3 py-1.5 rounded-lg backdrop-blur-sm hidden sm:block">
                    Drafty Windows • High Energy Bills • Unknown Plumbing
                  </div>
                </div>
              </div>

              {/* Slider Divider Bar */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-2xl z-20 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-navy-900 shadow-xl flex items-center justify-center font-bold text-xs border-2 border-terracotta-500">
                  <Sliders className="w-4 h-4 text-terracotta-600" />
                </div>
              </div>

              {/* Invisible Range Input for Interaction */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={handleSliderMove}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                aria-label="Slide to compare before and after"
              />
            </div>

            <p className="text-center text-xs text-slate-400 mt-4 flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-terracotta-500 mr-2 animate-ping"></span>
              Drag or swipe the slider left and right to inspect the quality difference
            </p>
          </div>
        ) : (
          /* Side-by-side comparison cards */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* The Old Way */}
            <div className="bg-slate-800/80 rounded-2xl p-6 sm:p-8 border border-red-900/40 shadow-xl">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center">
                  <XCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-white">Average Boston Resale (1960–1980)</h3>
                  <span className="text-xs text-red-400 font-semibold uppercase tracking-wider">High Risk &amp; Ongoing Costs</span>
                </div>
              </div>

              <ul className="space-y-4 text-sm text-slate-300">
                <li className="flex items-start">
                  <XCircle className="w-4 h-4 text-red-400 mr-2.5 mt-0.5 shrink-0" />
                  <span><strong>Drafty insulation &amp; old heating:</strong> \$450–\$700/mo winter oil or gas bills.</span>
                </li>
                <li className="flex items-start">
                  <XCircle className="w-4 h-4 text-red-400 mr-2.5 mt-0.5 shrink-0" />
                  <span><strong>Surprise repairs:</strong> Failing cast-iron pipes, roof leaks, or old electrical panel.</span>
                </li>
                <li className="flex items-start">
                  <XCircle className="w-4 h-4 text-red-400 mr-2.5 mt-0.5 shrink-0" />
                  <span><strong>Renovation stress:</strong> Kitchen and bath remodel averages \$65,000+ with 6-month delays.</span>
                </li>
                <li className="flex items-start">
                  <XCircle className="w-4 h-4 text-red-400 mr-2.5 mt-0.5 shrink-0" />
                  <span><strong>Zero Warranty:</strong> Bought "As-Is". Any issue after closing is 100% out of your pocket.</span>
                </li>
              </ul>
            </div>

            {/* The 976 Broadway Way */}
            <div className="bg-gradient-to-br from-navy-850 to-navy-900 rounded-2xl p-6 sm:p-8 border-2 border-emerald-500/60 shadow-2xl relative">
              <div className="absolute -top-3.5 right-6 bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                Smart Investment
              </div>

              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-white">976 Broadway New Construction</h3>
                  <span className="text-xs text-emerald-400 font-semibold uppercase tracking-wider">Turnkey &amp; Guaranteed</span>
                </div>
              </div>

              <ul className="space-y-4 text-sm text-slate-200">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-emerald-400 mr-2.5 mt-0.5 shrink-0" />
                  <span><strong>2026 Stretch Energy Code:</strong> High-efficiency dual-zone heat pumps. Low monthly utility bills.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-emerald-400 mr-2.5 mt-0.5 shrink-0" />
                  <span><strong>Designer Chef's Kitchen:</strong> Solid wood soft-close shaker cabinets, quartz island &amp; stainless appliances.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-emerald-400 mr-2.5 mt-0.5 shrink-0" />
                  <span><strong>Turnkey Move-in Ready:</strong> No contractors, no dust, no permits. Unpack and start living.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-emerald-400 mr-2.5 mt-0.5 shrink-0" />
                  <span><strong>Free 6-Month Builder Warranty:</strong> Full mechanical and structural coverage for complete family security.</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
