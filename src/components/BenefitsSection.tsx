"use client";

import Image from "next/image";
import { Sparkles, Utensils, Armchair, BedDouble, Trees, ShieldCheck, Car, Maximize2 } from "lucide-react";

interface BenefitsSectionProps {
  onOpenGallery: (category?: string) => void;
}

export default function BenefitsSection({ onOpenGallery }: BenefitsSectionProps) {
  const highlights = [
    {
      title: "Chef's Quartz Island Kitchen",
      category: "Kitchen & Dining",
      image: "/images/property/kitchen-main.jpg",
      description:
        "Custom soft-close white shaker cabinetry, premium quartz countertops, center entertainment island with breakfast bar seating, stainless steel appliances, and pendant lighting.",
      icon: Utensils,
      specs: "12' x 19'-6\" Open Layout",
    },
    {
      title: "Sun-Drenched Family Living Room",
      category: "Living Spaces",
      image: "/images/property/living-room.jpg",
      description:
        "Expansive 13' x 24' family room featuring oversized double windows, wide-plank engineered hardwood flooring, recessed LED illumination, and seamless flow into dining.",
      icon: Armchair,
      specs: "13' x 24' Family Room",
    },
    {
      title: "Primary Owner's Sanctuary Suite",
      category: "Bedrooms & Baths",
      image: "/images/property/master-bedroom.jpg",
      description:
        "A peaceful private retreat on the second floor featuring plush carpeting, a large walk-in wardrobe, and a dedicated designer master bathroom with custom wood vanity.",
      icon: BedDouble,
      specs: "13' x 18'-2\" + En-Suite Bath",
    },
    {
      title: "Walk-Up Attic & Flex Bonus Level",
      category: "Attic & Flex Space",
      image: "/images/property/floorplan-attic.png",
      description:
        "Full third-story walk-up attic with dual front dormer windows. Ideal for an executive home office, children's playroom, art studio, or private home theater.",
      icon: Trees,
      specs: "864 SF Potential Expansion",
    },
    {
      title: "Heated 2-Car Garage & Mudroom",
      category: "Basement & Garage",
      image: "/images/property/gallery/01_Garage.jpg",
      description:
        "Drive right in from cold New England winters. Features direct sheltered interior access, EV charger pre-wiring, and generous basement storage for sports gear and seasonal items.",
      icon: Car,
      specs: "2-Car Drive-In + Storage",
    },
    {
      title: "Modern Dining & Entertaining Area",
      category: "Kitchen & Dining",
      image: "/images/property/gallery/05_Dinner_room.jpg",
      description:
        "Dedicated dining room adjacent to the kitchen, bathed in natural light through classic colonial sash windows. Perfect for holiday dinners and family Sunday brunches.",
      icon: Sparkles,
      specs: "12' x 13' Formal Dining",
    },
  ];

  return (
    <section id="benefits" className="py-20 bg-cream-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-navy-900/10 text-navy-900 text-xs font-bold uppercase tracking-widest mb-3 border border-navy-900/15">
            <Sparkles className="w-3.5 h-3.5 mr-1.5 text-terracotta-500" />
            Designed For Family Wellbeing &amp; Comfort
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
            Interior &amp; Luxury Upgrades
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Every square foot was drafted to maximize comfort, natural sunlight, acoustic peace, and functional elegance for everyday family living.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image container */}
                  <div
                    className="relative aspect-[16/10] overflow-hidden bg-slate-100 cursor-pointer"
                    onClick={() => onOpenGallery(item.category)}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>

                    {/* Quick zoom badge */}
                    <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1 rounded-md flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3 h-3 mr-1" />
                      View High-Res
                    </div>

                    <div className="absolute top-3 left-3 bg-navy-900/90 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20">
                      {item.specs}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <div className="flex items-center space-x-2 text-terracotta-600 text-xs font-bold uppercase tracking-wider mb-2">
                      <Icon className="w-4 h-4" />
                      <span>{item.category}</span>
                    </div>

                    <h3 className="text-xl font-serif font-bold text-navy-900 mb-2.5 group-hover:text-terracotta-600 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenGallery(item.category)}
                    className="text-xs font-semibold text-terracotta-600 hover:text-terracotta-700 flex items-center group/btn"
                  >
                    Explore all photos of this space &rarr;
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Family Wellness & Acoustic Comfort Banner */}
        <div className="mt-14 bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 text-white rounded-2xl p-8 sm:p-10 shadow-xl border border-slate-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start">
              <div className="w-12 h-12 rounded-xl bg-terracotta-500/20 text-terracotta-400 flex items-center justify-center mb-3">
                <Trees className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-lg text-white mb-1">
                Zero-VOC &amp; Family Air Purity
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Finished with certified non-toxic zero-VOC paints and continuous fresh-air ventilation to safeguard kids and pets.
              </p>
            </div>

            <div className="flex flex-col items-center md:items-start">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-lg text-white mb-1">
                Soundproof Acoustic Quiet
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Double-pane argon gas windows and insulated subflooring eliminate street noise and upstairs footsteps.
              </p>
            </div>

            <div className="flex flex-col items-center md:items-start">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-3">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-lg text-white mb-1">
                New England All-Season Comfort
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Engineered for harsh Massachusetts winters and humid summers with multi-zone heating and central air conditioning.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
