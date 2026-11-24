"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2, Play, Grid, Sparkles } from "lucide-react";
import { useLanguage, COPY } from "@/lib/i18n";

interface GalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: string;
}

export default function GalleryModal({ isOpen, onClose, initialCategory = "all" }: GalleryModalProps) {
  const { lang } = useLanguage();
  const t = COPY[lang].modal;
  const images = [
    {
      src: "/images/property/hero-daylight.jpg",
      title: "Front Exterior Elevation (Daylight)",
      category: "Exterior & Basement",
      desc: "Classic New England colonial architecture with white trim, dormers, and front porch.",
    },
    {
      src: "/images/property/hero-twilight.jpg",
      title: "Front Exterior Elevation (Twilight)",
      category: "Exterior & Basement",
      desc: "Architectural lighting, glowing warm interiors, and private asphalt driveway.",
    },
    {
      src: "/images/property/kitchen-main.jpg",
      title: "Chef's Luxury Kitchen & Quartz Island",
      category: "Kitchen & Dining",
      desc: "Quartz waterfall breakfast island, white shaker cabinetry, stainless appliances.",
    },
    {
      src: "/images/property/gallery/07_Kitchen.jpg",
      title: "Kitchen Gourmet Range & Backsplash",
      category: "Kitchen & Dining",
      desc: "Subway tile backsplash, gas range, under-cabinet illumination.",
    },
    {
      src: "/images/property/gallery/09_Kitchen.jpg",
      title: "Kitchen Panoramic Angle",
      category: "Kitchen & Dining",
      desc: "Seamless sightlines into the formal dining and living areas.",
    },
    {
      src: "/images/property/gallery/05_Dinner_room.jpg",
      title: "Formal Dining Room",
      category: "Kitchen & Dining",
      desc: "Spacious family dining room with designer chandelier and natural daylight.",
    },
    {
      src: "/images/property/living-room.jpg",
      title: "Main Family Room & Living Space",
      category: "Living Spaces",
      desc: "13' x 24' expansive living room with engineered hardwood and sheer drapery.",
    },
    {
      src: "/images/property/gallery/14_Family_Room.jpg",
      title: "Family Room Lounge Area",
      category: "Living Spaces",
      desc: "Designed for comfortable seating, entertainment center, and family gatherings.",
    },
    {
      src: "/images/property/gallery/03_Entrance.jpg",
      title: "Grand Front Foyer & Entrance",
      category: "Living Spaces",
      desc: "Welcoming entryway with coat closet and direct access to powder room.",
    },
    {
      src: "/images/property/gallery/04_Hallway.jpg",
      title: "Upper Staircase & Landing Hallway",
      category: "Living Spaces",
      desc: "Hardwood stairs leading to the second-floor bedrooms and walk-up attic.",
    },
    {
      src: "/images/property/master-bedroom.jpg",
      title: "Primary Master Bedroom Suite",
      category: "Bedrooms & Baths",
      desc: "13' x 18'-2\" king bedroom with plush carpet, walk-in closet, and ensuite bath.",
    },
    {
      src: "/images/property/master-bedroom-alt.jpg",
      title: "Master Suite Alternate Perspective",
      category: "Bedrooms & Baths",
      desc: "Triple sash window overlooking serene New England tree canopy.",
    },
    {
      src: "/images/property/gallery/17_Bathroom_Master_s.png",
      title: "En-Suite Master Bathroom",
      category: "Bedrooms & Baths",
      desc: "Custom warm wood vanity, matte black fixtures, designer mirror, and luxury tiling.",
    },
    {
      src: "/images/property/gallery/19_Bedroom_02.jpg",
      title: "Bedroom 02 (12' x 15'-6\")",
      category: "Bedrooms & Baths",
      desc: "Spacious second bedroom with generous closet and warm natural sunlight.",
    },
    {
      src: "/images/property/gallery/21_Bedroom_03.jpg",
      title: "Bedroom 03 (12' x 14'-4\")",
      category: "Bedrooms & Baths",
      desc: "Ideal guest room, nursery, or executive home study.",
    },
    {
      src: "/images/property/gallery/21_Social_bathroom.png",
      title: "Second Floor Full Social Bathroom",
      category: "Bedrooms & Baths",
      desc: "Complete with tub/shower combo, quartz vanity, and porcelain tile.",
    },
    {
      src: "/images/property/gallery/10_Half_Bathroom_OPTION_01.png",
      title: "First Floor Powder Room",
      category: "Bedrooms & Baths",
      desc: "Convenient half-bath located off the main hallway for guests.",
    },
    {
      src: "/images/property/floorplan-attic.png",
      title: "Walk-Up Attic 3rd Level (Bonus Space)",
      category: "Exterior & Basement",
      desc: "864 SF of expandable flex space with front dormer windows.",
    },
    {
      src: "/images/property/gallery/01_Garage.jpg",
      title: "Attached 2-Car Drive-In Garage",
      category: "Exterior & Basement",
      desc: "Heated, drive-in sheltered garage with high ceiling and EV charger capability.",
    },
    {
      src: "/images/property/gallery/02_BASEMENT.jpg",
      title: "Full Concrete Basement & Storage",
      category: "Exterior & Basement",
      desc: "Dry poured concrete foundation, mechanical area, and abundant storage.",
    },
  ];

  const categories = ["All", "Kitchen & Dining", "Living Spaces", "Bedrooms & Baths", "Exterior & Basement"];

  const [activeCategory, setActiveCategory] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (initialCategory && initialCategory !== "all") {
      const match = categories.find((c) => c.toLowerCase().includes(initialCategory.toLowerCase()));
      if (match) setActiveCategory(match);
    }
  }, [initialCategory]);

  const filteredImages = activeCategory === "All"
    ? images
    : images.filter((img) => img.category === activeCategory);

  const currentImg = filteredImages[currentIndex] || filteredImages[0] || images[0];

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredImages.length]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between text-white animate-fadeIn">
      {/* Top Header Bar */}
      <div className="p-4 sm:px-8 sm:py-4 flex justify-between items-center border-b border-white/10 bg-navy-950/80">
        <div>
          <span className="text-xs uppercase tracking-widest text-amber-400 font-bold block">
            {t.eyebrow}
          </span>
          <h3 className="font-serif font-bold text-lg text-white">
            {t.title}
          </h3>
        </div>

        {/* Category Filters */}
        <div className="hidden md:flex items-center space-x-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setCurrentIndex(0);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                activeCategory === cat
                  ? "bg-terracotta-500 text-white shadow-sm"
                  : "bg-white/10 text-slate-300 hover:bg-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition focus:outline-none"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex-1 flex items-center justify-center p-4 sm:p-8 overflow-hidden">
        <button
          type="button"
          onClick={prevImage}
          className="absolute left-4 sm:left-8 z-30 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 transition hover:scale-110"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="relative w-full max-w-5xl h-[55vh] sm:h-[65vh] rounded-2xl overflow-hidden shadow-2xl bg-black border border-white/15">
          <Image
            src={currentImg.src}
            alt={currentImg.title}
            fill
            className="object-contain"
            priority
          />
        </div>

        <button
          type="button"
          onClick={nextImage}
          className="absolute right-4 sm:right-8 z-30 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 transition hover:scale-110"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Bottom Info Bar & Thumbnails */}
      <div className="p-4 sm:px-8 border-t border-white/10 bg-navy-950/80">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 mb-3">
          <div className="text-center sm:text-left">
            <span className="text-[11px] uppercase tracking-wider text-terracotta-400 font-bold">
              {currentImg.category} • {t.photoOf} {currentIndex + 1} {t.of} {filteredImages.length}
            </span>
            <h4 className="font-serif font-bold text-base sm:text-lg text-white">
              {currentImg.title}
            </h4>
            <p className="text-xs text-slate-300 mt-0.5 max-w-xl">{currentImg.desc}</p>
          </div>

          <a
            href="#schedule-tour"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold text-xs uppercase tracking-wider transition shadow-md whitespace-nowrap"
          >
            {t.scheduleBtn}
          </a>
        </div>

        {/* Thumbnails strip */}
        <div className="flex space-x-2 overflow-x-auto py-2 max-w-5xl mx-auto scrollbar-none">
          {filteredImages.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition ${
                currentIndex === idx
                  ? "border-terracotta-500 scale-105"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={img.src} alt={img.title} fill className="object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
