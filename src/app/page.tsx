"use client";

import { useState } from "react";
import Header from "@/components/Header";
import HeroLeadForm from "@/components/HeroLeadForm";
import HeroVisual from "@/components/HeroVisual";
import QuickSpecsBar from "@/components/QuickSpecsBar";
import InteriorUpgradesSection from "@/components/InteriorUpgradesSection";
import FloorPlanSection from "@/components/FloorPlanSection";
import BookingAndAgentSection from "@/components/BookingAndAgentSection";
import Footer from "@/components/Footer";
import GalleryModal from "@/components/GalleryModal";
import { LanguageProvider, useLanguage, COPY } from "@/lib/i18n";

function LandingContent() {
  const { lang } = useLanguage();
  const t = COPY[lang].hero;

  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryCategory, setGalleryCategory] = useState("all");
  const [selectedTourDate, setSelectedTourDate] = useState<string>("");
  const [selectedTourTime, setSelectedTourTime] = useState<string>("");

  const handleOpenGallery = (category: string = "all") => {
    setGalleryCategory(category);
    setGalleryOpen(true);
  };

  const handleSelectSlot = (date: string, time: string) => {
    setSelectedTourDate(date);
    setSelectedTourTime(time);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-800 selection:bg-terracotta-500 selection:text-white">
      {/* 1. Top Header with USA & Spain Language Switcher */}
      <Header />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <section className="pt-6 sm:pt-10 pb-8 sm:pb-12 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Title & Subhead */}
            <div className="max-w-3xl mb-8">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight leading-tight">
                {t.title}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {t.subtitle}
              </p>
            </div>

            {/* Hero Grid: Form on Left, Property Render on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Form */}
              <div id="schedule-tour" className="lg:col-span-5 w-full">
                <HeroLeadForm
                  initialDate={selectedTourDate}
                  initialTime={selectedTourTime}
                />
              </div>

              {/* Right Column: Hero Visual with 3D Tour CTA */}
              <div className="lg:col-span-7 w-full">
                <HeroVisual onOpenGallery={handleOpenGallery} />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Quick Specs Ribbon */}
        <QuickSpecsBar />

        {/* 4. Interior & Luxury Upgrades Section */}
        <InteriorUpgradesSection onOpenGallery={handleOpenGallery} />

        {/* 5. In-Depth Property Layout Section */}
        <FloorPlanSection />

        {/* 6. Book Your Private Walk-Through & Agent Badges */}
        <BookingAndAgentSection onSelectSlot={handleSelectSlot} />
      </main>

      {/* 7. Footer */}
      <Footer />

      {/* 8. 3D Virtual Tour & Photo Lightbox Modal */}
      <GalleryModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        initialCategory={galleryCategory}
      />
    </div>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <LandingContent />
    </LanguageProvider>
  );
}
