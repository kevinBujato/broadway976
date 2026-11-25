"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import HeroLeadForm from "@/components/HeroLeadForm";
import PropertyLocationBar from "@/components/PropertyLocationBar";
import HeroVisual from "@/components/HeroVisual";
import QuickSpecsBar from "@/components/QuickSpecsBar";
import InteriorUpgradesSection from "@/components/InteriorUpgradesSection";
import FloorPlanSection from "@/components/FloorPlanSection";
import BookingAndAgentSection from "@/components/BookingAndAgentSection";
import Footer from "@/components/Footer";
import GalleryModal from "@/components/GalleryModal";
import {
  OfferBannerModule,
  BeforeAfterModule,
  FaqListModule,
  RichTextModule,
} from "@/components/ExtraModules";
import { LanguageProvider, useLanguage } from "@/lib/i18n";
import {
  LandingConfig,
  LandingSection,
  HeroSettings,
  SpecsBarSettings,
  InteriorUpgradesSettings,
  PropertyLayoutSettings,
  WalkthroughBookingSettings,
  OfferBannerSettings,
  BeforeAfterSettings,
  FaqListSettings,
  RichTextSettings,
} from "@/lib/landingConfig";
import { pickText, getHeroHeadingSizeClass } from "@/lib/landingHelpers";

interface LandingClientProps {
  initialConfig: LandingConfig;
}

function SelectableBlock({
  id,
  label,
  isPreview,
  inspectorActive,
  isSelected,
  isHovered,
  onSelect,
  onHover,
  children,
}: {
  id: string;
  label: string;
  isPreview: boolean;
  inspectorActive: boolean;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
  children: React.ReactNode;
}) {
  if (!isPreview || !inspectorActive) {
    return <>{children}</>;
  }

  const active = isSelected || isHovered;
  return (
    <div
      id={`preview-section-${id}`}
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
      onClick={(e) => {
        // Allow interactive preview controls if alt-clicked, otherwise select section
        e.preventDefault();
        e.stopPropagation();
        onSelect(id);
      }}
      className="relative cursor-pointer transition-all"
      style={{
        outline: isSelected
          ? "2px solid #2563EB"
          : isHovered
          ? "2px dashed #60A5FA"
          : "1px solid transparent",
        outlineOffset: "-2px",
      }}
    >
      {active && (
        <div
          className="absolute top-2 left-2 z-50 px-2.5 py-1 rounded text-[11px] font-bold text-white shadow-md pointer-events-none"
          style={{ backgroundColor: isSelected ? "#2563EB" : "#3B82F6" }}
        >
          {label}
        </div>
      )}
      {children}
    </div>
  );
}

function LandingContent({ initialConfig }: LandingClientProps) {
  const { lang, setLang } = useLanguage();
  const [config, setConfig] = useState<LandingConfig>(initialConfig);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryCategory, setGalleryCategory] = useState("all");
  const [selectedTourDate, setSelectedTourDate] = useState<string>("");
  const [selectedTourTime, setSelectedTourTime] = useState<string>("");
  const [selectedDateIso, setSelectedDateIso] = useState<string>("");

  // Builder preview state
  const [isPreview, setIsPreview] = useState(false);
  const [inspectorActive, setInspectorActive] = useState(true);
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [hoveredSectionId, setHoveredSectionId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview") === "builder") {
      setIsPreview(true);
      window.parent?.postMessage({ type: "PREVIEW_READY" }, "*");
    }

    const handleMessage = (event: MessageEvent) => {
      const msg = event.data;
      if (!msg || typeof msg !== "object") return;
      if (msg.type === "LANDING_CONFIG_UPDATE" && msg.config) {
        setConfig(msg.config);
      } else if (msg.type === "SET_INSPECTOR_ACTIVE") {
        setInspectorActive(Boolean(msg.active));
      } else if (msg.type === "SET_SELECTED_SECTION") {
        setSelectedSectionId(msg.sectionId || null);
        const el = document.getElementById(`preview-section-${msg.sectionId}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      } else if (msg.type === "SET_HOVERED_SECTION") {
        setHoveredSectionId(msg.sectionId || null);
      } else if (msg.type === "SET_LANG" && (msg.lang === "en" || msg.lang === "es")) {
        setLang(msg.lang);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [setLang]);

  const handleOpenGallery = (category: string = "all") => {
    setGalleryCategory(category);
    setGalleryOpen(true);
  };

  const handleSelectSlot = (date: string, time: string, dateIso?: string) => {
    setSelectedTourDate(date);
    setSelectedTourTime(time);
    setSelectedDateIso(dateIso || "");
  };

  const notifySelect = (sectionId: string) => {
    setSelectedSectionId(sectionId);
    window.parent?.postMessage({ type: "SECTION_SELECTED", sectionId }, "*");
  };

  const notifyHover = (sectionId: string | null) => {
    setHoveredSectionId(sectionId);
    window.parent?.postMessage({ type: "SECTION_HOVERED", sectionId }, "*");
  };

  const renderSection = (section: LandingSection) => {
    if (!section.visible) return null;

    let content: React.ReactNode = null;
    if (section.type === "hero") {
      const s = section.settings as HeroSettings;
      content = (
        <section
          className="pt-6 sm:pt-10 pb-8 sm:pb-12"
          style={{
            backgroundColor: section.style?.backgroundColor || "#ffffff",
            color: section.style?.textColor || "#0b1528",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <h1
                className={`${getHeroHeadingSizeClass(
                  section.style?.headingSize
                )} font-serif font-bold tracking-tight leading-tight`}
                style={{ color: section.style?.textColor || "#0b1528" }}
              >
                {pickText(s.title, lang)}
              </h1>
              <p className="mt-3 text-sm sm:text-base opacity-75 leading-relaxed">
                {pickText(s.subtitle, lang)}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div id="schedule-tour" className="lg:col-span-5 w-full space-y-4">
                <HeroLeadForm
                  initialDate={selectedTourDate}
                  initialTime={selectedTourTime}
                  scheduledDateIso={selectedDateIso}
                  formBackgroundColor={s.formBackgroundColor || "#0b1528"}
                  accentColor={section.style?.accentColor || config.theme.accentColor}
                  submitLabel={pickText(s.formButtonLabel, lang)}
                  disclaimerText={pickText(s.formDisclaimer, lang)}
                />
                <PropertyLocationBar
                  address={s.locationAddress || "976 Broadway, Haverhill, MA 01832"}
                  accentColor={section.style?.accentColor || config.theme.accentColor}
                />
              </div>

              <div className="lg:col-span-7 w-full">
                <HeroVisual
                  onOpenGallery={handleOpenGallery}
                  dayImage={s.dayImage}
                  twilightImage={s.twilightImage}
                  showDayTwilightToggle={s.showDayTwilightToggle !== false}
                  virtualTourLabel={pickText(s.virtualTourLabel, lang)}
                />
              </div>
            </div>
          </div>
        </section>
      );
    } else if (section.type === "specs_bar") {
      content = (
        <QuickSpecsBar
          config={section.settings as SpecsBarSettings}
          style={section.style}
        />
      );
    } else if (section.type === "interior_upgrades") {
      content = (
        <InteriorUpgradesSection
          onOpenGallery={handleOpenGallery}
          config={section.settings as InteriorUpgradesSettings}
          style={section.style}
        />
      );
    } else if (section.type === "property_layout") {
      content = (
        <FloorPlanSection
          config={section.settings as PropertyLayoutSettings}
          style={section.style}
        />
      );
    } else if (section.type === "walkthrough_booking") {
      content = (
        <BookingAndAgentSection
          onSelectSlot={handleSelectSlot}
          config={section.settings as WalkthroughBookingSettings}
          style={section.style}
        />
      );
    } else if (section.type === "offer_banner") {
      content = (
        <OfferBannerModule
          config={section.settings as OfferBannerSettings}
          style={section.style}
        />
      );
    } else if (section.type === "before_after") {
      content = (
        <BeforeAfterModule
          config={section.settings as BeforeAfterSettings}
          style={section.style}
        />
      );
    } else if (section.type === "faq_list") {
      content = (
        <FaqListModule
          config={section.settings as FaqListSettings}
          style={section.style}
        />
      );
    } else if (section.type === "rich_text") {
      content = (
        <RichTextModule
          config={section.settings as RichTextSettings}
          style={section.style}
        />
      );
    }

    return (
      <SelectableBlock
        key={section.id}
        id={section.id}
        label={section.name}
        isPreview={isPreview}
        inspectorActive={inspectorActive}
        isSelected={selectedSectionId === section.id}
        isHovered={hoveredSectionId === section.id}
        onSelect={notifySelect}
        onHover={notifyHover}
      >
        {content}
      </SelectableBlock>
    );
  };

  return (
    <div
      className="min-h-screen flex flex-col font-sans text-slate-800 selection:bg-terracotta-500 selection:text-white"
      style={{ backgroundColor: config.theme.canvasBackground || "#ffffff" }}
    >
      <SelectableBlock
        id="header_section"
        label="Encabezado (Header)"
        isPreview={isPreview}
        inspectorActive={inspectorActive}
        isSelected={selectedSectionId === "header_section"}
        isHovered={hoveredSectionId === "header_section"}
        onSelect={notifySelect}
        onHover={notifyHover}
      >
        <Header config={config.header} accentColor={config.theme.accentColor} />
      </SelectableBlock>

      <main className="flex-1">
        {config.sections.map((section) => renderSection(section))}
      </main>

      <SelectableBlock
        id="footer_section"
        label="Pie de página (Footer)"
        isPreview={isPreview}
        inspectorActive={inspectorActive}
        isSelected={selectedSectionId === "footer_section"}
        isHovered={hoveredSectionId === "footer_section"}
        onSelect={notifySelect}
        onHover={notifyHover}
      >
        <Footer config={config.footer} />
      </SelectableBlock>

      <GalleryModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        initialCategory={galleryCategory}
      />
    </div>
  );
}

export default function LandingClient({ initialConfig }: LandingClientProps) {
  return (
    <LanguageProvider>
      <LandingContent initialConfig={initialConfig} />
    </LanguageProvider>
  );
}
