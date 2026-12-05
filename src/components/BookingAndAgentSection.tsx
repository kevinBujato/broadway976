"use client";

import { useState, useMemo } from "react";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldCheck,
  Sun,
  Sunset,
  Check,
  ArrowRight,
} from "lucide-react";
import HeroLeadForm from "./HeroLeadForm";
import { useLanguage, COPY } from "@/lib/i18n";
import {
  SectionStyle,
  WalkthroughBookingSettings,
  getDefaultSectionSettings,
} from "@/lib/landingConfig";
import { pickText, getHeadingSizeClass, getPaddingYClass } from "@/lib/landingHelpers";

interface BookingAndAgentSectionProps {
  onSelectSlot?: (date: string, time: string, dateIso?: string) => void;
  config?: WalkthroughBookingSettings;
  style?: SectionStyle;
}

const WEEKDAY_LABELS = {
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  es: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
};

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function BookingAndAgentSection({
  onSelectSlot,
  config,
  style,
}: BookingAndAgentSectionProps) {
  const { lang } = useLanguage();
  const t = COPY[lang].booking;
  const defaults = getDefaultSectionSettings("walkthrough_booking");
  const resolvedConfig = (config || defaults.settings) as WalkthroughBookingSettings;
  const resolvedStyle = style || defaults.style;
  const accentColor = resolvedStyle.accentColor || "#d95a32";

  const locale = lang === "es" ? "es-ES" : "en-US";
  const weekdays = WEEKDAY_LABELS[lang];

  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  const monthLabel = today.toLocaleDateString(locale, { month: "long", year: "numeric" });

  const formatShortDate = (d: Date) =>
    d.toLocaleDateString(locale, { month: "short", day: "numeric" });

  const monthWeeks = useMemo(() => {
    const firstOfMonth = new Date(currentYear, currentMonth, 1);
    const lastOfMonth = new Date(currentYear, currentMonth + 1, 0);

    const startSunday = new Date(firstOfMonth);
    startSunday.setDate(firstOfMonth.getDate() - firstOfMonth.getDay());

    const weeks: Date[][] = [];
    const cursor = new Date(startSunday);

    while (cursor <= lastOfMonth) {
      const week: Date[] = [];
      for (let i = 0; i < 7; i++) {
        week.push(new Date(cursor));
        cursor.setDate(cursor.getDate() + 1);
      }
      weeks.push(week);
    }
    return weeks;
  }, [currentYear, currentMonth]);

  const initialWeekIndex = useMemo(() => {
    const idx = monthWeeks.findIndex((week) => week.some((d) => isSameDay(d, today)));
    return idx >= 0 ? idx : 0;
  }, [monthWeeks, today]);

  const [viewMode, setViewMode] = useState<"week" | "month">("week");
  const [weekIndex, setWeekIndex] = useState<number>(initialWeekIndex);
  const [selectionMode, setSelectionMode] = useState<"day" | "full-week">("day");
  const [selectedDate, setSelectedDate] = useState<Date>(today);
  const [period, setPeriod] = useState<"morning" | "afternoon">("morning");
  const [selectedTime, setSelectedTime] = useState<string>("11:00 AM");
  const [step, setStep] = useState<"pick-slot" | "enter-details">("pick-slot");

  const activeWeek = monthWeeks[weekIndex] || monthWeeks[0];

  const isDateSelectable = (d: Date): boolean => {
    return d.getMonth() === currentMonth && d >= today;
  };

  const morningSlots = useMemo(
    () => ["8:30 AM", "9:00 AM", "10:00 AM", "11:00 AM", "11:30 AM", t.flexibleAm],
    [t.flexibleAm]
  );
  const afternoonSlots = useMemo(
    () => ["12:30 PM", "1:30 PM", "3:00 PM", "4:30 PM", "5:30 PM", t.flexiblePm],
    [t.flexiblePm]
  );

  const timeSlots = period === "morning" ? morningSlots : afternoonSlots;

  const selectedDateLabel = useMemo(() => {
    if (selectionMode === "full-week") {
      const validDays = activeWeek.filter(isDateSelectable);
      if (validDays.length === 0) return formatShortDate(selectedDate);
      const first = validDays[0];
      const last = validDays[validDays.length - 1];
      return `${t.fullWeekLabel} (${formatShortDate(first)} – ${formatShortDate(last)})`;
    }
    return selectedDate.toLocaleDateString(locale, {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  }, [selectionMode, activeWeek, selectedDate, currentMonth, today, locale, t.fullWeekLabel]);

  const activeDateIso = selectionMode === "day" ? toIsoDate(selectedDate) : "";

  const handleSelectDay = (d: Date) => {
    if (!isDateSelectable(d)) return;
    setSelectionMode("day");
    setSelectedDate(d);
    const matchingWeek = monthWeeks.findIndex((w) => w.some((wd) => isSameDay(wd, d)));
    if (matchingWeek >= 0) setWeekIndex(matchingWeek);
    if (onSelectSlot) {
      onSelectSlot(
        d.toLocaleDateString(locale, { weekday: "short", month: "short", day: "numeric" }),
        selectedTime,
        toIsoDate(d)
      );
    }
  };

  const handleSelectFullWeek = () => {
    const validDays = activeWeek.filter(isDateSelectable);
    if (validDays.length === 0) return;
    setSelectionMode("full-week");
    const first = validDays[0];
    const last = validDays[validDays.length - 1];
    const label = `${t.fullWeekLabel} (${formatShortDate(first)} – ${formatShortDate(last)})`;
    if (onSelectSlot) onSelectSlot(label, selectedTime, "");
  };

  const handlePeriodChange = (newPeriod: "morning" | "afternoon") => {
    setPeriod(newPeriod);
    const defaultSlot = newPeriod === "morning" ? morningSlots[3] : afternoonSlots[2];
    setSelectedTime(defaultSlot);
    if (onSelectSlot) onSelectSlot(selectedDateLabel, defaultSlot, activeDateIso);
  };

  const handleTimeSelect = (slot: string) => {
    setSelectedTime(slot);
    if (onSelectSlot) onSelectSlot(selectedDateLabel, slot, activeDateIso);
  };

  const weekHasAvailableDays = (idx: number): boolean => {
    return monthWeeks[idx]?.some(isDateSelectable) ?? false;
  };

  const validWeekDays = activeWeek.filter(isDateSelectable);
  const weekRangeText = `${formatShortDate(validWeekDays[0] || today)} – ${formatShortDate(
    validWeekDays[validWeekDays.length - 1] || today
  )}`;

  return (
    <section
      className={`${getPaddingYClass(resolvedStyle.paddingY)} border-t border-slate-100`}
      style={{
        backgroundColor: resolvedStyle.backgroundColor || "#ffffff",
        color: resolvedStyle.textColor || "#0b1528",
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-10">
          <h2
            className={`${getHeadingSizeClass(resolvedStyle.headingSize)} font-serif font-bold tracking-tight`}
            style={{ color: resolvedStyle.textColor || "#0b1528" }}
          >
            {pickText(resolvedConfig.heading, lang)}
          </h2>
          <p className="mt-2 text-xs sm:text-sm opacity-75">
            {pickText(resolvedConfig.subheading, lang)}
          </p>
        </div>

        {/* Calendly Style Booking Widget */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden mb-16 flex flex-col md:flex-row text-slate-800">
          {/* Left panel */}
          <div className="p-6 sm:p-7 md:w-5/12 bg-slate-50 border-b md:border-b-0 md:border-r border-slate-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 text-blue-600 font-bold text-lg mb-4">
                <div className="w-6 h-6 rounded-full border-2 border-blue-600 flex items-center justify-center text-xs">
                  C
                </div>
                <span>{t.calendlyBrand}</span>
              </div>
              <h3 className="font-serif font-bold text-navy-900 text-lg mb-1.5 leading-snug">
                {pickText(resolvedConfig.leftTitle, lang)}
              </h3>
              <p className="text-xs text-slate-600 mb-5 leading-relaxed">
                {pickText(resolvedConfig.leftDesc, lang)}
              </p>

              {/* Live Selection Summary Card */}
              <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm space-y-2.5">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {t.selectedLabel}
                </span>
                <div className="flex items-center text-xs font-semibold text-navy-900">
                  <CalendarIcon className="w-4 h-4 mr-2 shrink-0" style={{ color: accentColor }} />
                  <span>{selectedDateLabel}</span>
                </div>
                <div className="flex items-center text-xs font-semibold text-navy-900">
                  <Clock className="w-4 h-4 mr-2 text-blue-600 shrink-0" />
                  <span>
                    {selectedTime} ({period === "morning" ? t.morningShort : t.afternoonShort})
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/80 text-[11px] text-slate-500 font-medium">
              {pickText(resolvedConfig.durationFooter, lang)}
            </div>
          </div>

          {/* Right panel: Interactive Calendar & Inline Form */}
          <div className="p-6 sm:p-7 md:w-7/12">
            {step === "enter-details" ? (
              <HeroLeadForm
                variant="light"
                source="Calendly Inline Walk-Through Form"
                initialDate={selectedDateLabel}
                initialTime={`${selectedTime} (${period === "morning" ? t.morningShort : t.afternoonShort})`}
                scheduledDateIso={activeDateIso}
                accentColor={accentColor}
                submitLabel={COPY[lang].form.submitInline}
                onBack={() => setStep("pick-slot")}
              />
            ) : (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-serif font-bold text-base text-navy-900 capitalize">
                      {monthLabel}
                    </span>
                    {viewMode === "week" && (
                      <div className="inline-flex items-center space-x-1 ml-1">
                        <button
                          type="button"
                          onClick={() => weekIndex > 0 && weekHasAvailableDays(weekIndex - 1) && setWeekIndex(weekIndex - 1)}
                          disabled={weekIndex === 0 || !weekHasAvailableDays(weekIndex - 1)}
                          aria-label="Previous week"
                          className="p-1 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-35 disabled:pointer-events-none transition"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => weekIndex < monthWeeks.length - 1 && weekHasAvailableDays(weekIndex + 1) && setWeekIndex(weekIndex + 1)}
                          disabled={weekIndex >= monthWeeks.length - 1 || !weekHasAvailableDays(weekIndex + 1)}
                          aria-label="Next week"
                          className="p-1 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-35 disabled:pointer-events-none transition"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="inline-flex p-0.5 bg-slate-100 rounded-lg border border-slate-200 text-[11px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setViewMode("week")}
                      className={`px-2.5 py-1 rounded-md transition ${
                        viewMode === "week"
                          ? "bg-white text-navy-900 shadow-sm"
                          : "text-slate-500 hover:text-navy-900"
                      }`}
                    >
                      {t.weekView}
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("month")}
                      className={`px-2.5 py-1 rounded-md transition ${
                        viewMode === "month"
                          ? "bg-white text-navy-900 shadow-sm"
                          : "text-slate-500 hover:text-navy-900"
                      }`}
                    >
                      {t.fullMonth}
                    </button>
                  </div>
                </div>

                {viewMode === "week" ? (
                  <div className="space-y-2.5">
                    <div className="grid grid-cols-7 gap-1.5 text-center">
                      {activeWeek.map((d, idx) => {
                        const selectable = isDateSelectable(d);
                        const isSelectedDay = selectionMode === "day" && isSameDay(d, selectedDate);
                        const isInSelectedWeek = selectionMode === "full-week" && selectable;

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={!selectable}
                            onClick={() => handleSelectDay(d)}
                            className={`py-2 px-1 rounded-lg transition text-center border ${
                              !selectable
                                ? "text-slate-300 border-transparent bg-slate-50/60 cursor-not-allowed"
                                : isSelectedDay
                                ? "bg-navy-900 text-white border-navy-900 font-bold shadow-sm"
                                : isInSelectedWeek
                                ? "bg-blue-50 text-blue-800 border-blue-300 font-semibold"
                                : "text-slate-700 border-slate-200 hover:bg-slate-100 font-medium"
                            }`}
                          >
                            <span
                              className={`block text-[10px] uppercase ${
                                isSelectedDay ? "text-slate-300" : "text-slate-400"
                              }`}
                            >
                              {weekdays[d.getDay()]}
                            </span>
                            <span className="block text-sm mt-0.5">{d.getDate()}</span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={handleSelectFullWeek}
                      className={`w-full py-1.5 px-3 rounded-lg text-xs font-semibold border transition flex items-center justify-center ${
                        selectionMode === "full-week"
                          ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                          : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      <Check
                        className={`w-3.5 h-3.5 mr-1.5 ${
                          selectionMode === "full-week" ? "opacity-100" : "opacity-40"
                        }`}
                      />
                      {t.flexiblePrefix} ({weekRangeText})
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase text-slate-400">
                      {weekdays.map((wd) => (
                        <div key={wd} className="py-1">
                          {wd}
                        </div>
                      ))}
                    </div>
                    <div className="space-y-1">
                      {monthWeeks.map((week, wIdx) => (
                        <div key={wIdx} className="grid grid-cols-7 gap-1 text-center">
                          {week.map((d, dIdx) => {
                            const inMonth = d.getMonth() === currentMonth;
                            const selectable = isDateSelectable(d);
                            const isSelectedDay = selectionMode === "day" && isSameDay(d, selectedDate);
                            const isInSelectedWeek =
                              selectionMode === "full-week" && wIdx === weekIndex && selectable;

                            if (!inMonth) {
                              return <div key={dIdx} className="py-1.5" />;
                            }

                            return (
                              <button
                                key={dIdx}
                                type="button"
                                disabled={!selectable}
                                onClick={() => handleSelectDay(d)}
                                className={`py-1.5 rounded-lg text-xs transition border ${
                                  !selectable
                                    ? "text-slate-300 border-transparent cursor-not-allowed"
                                    : isSelectedDay
                                    ? "bg-navy-900 text-white border-navy-900 font-bold shadow-sm"
                                    : isInSelectedWeek
                                    ? "bg-blue-50 text-blue-800 border-blue-300 font-semibold"
                                    : "text-slate-700 border-slate-200 hover:bg-slate-100 font-medium"
                                }`}
                              >
                                {d.getDate()}
                              </button>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    {t.timeOfDayLabel}
                  </span>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => handlePeriodChange("morning")}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold border transition flex items-center justify-center ${
                        period === "morning"
                          ? "bg-navy-900 text-white border-navy-900 shadow-sm"
                          : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      <Sun className={`w-3.5 h-3.5 mr-1.5 ${period === "morning" ? "text-amber-400" : "text-amber-500"}`} />
                      {t.morning}
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePeriodChange("afternoon")}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold border transition flex items-center justify-center ${
                        period === "afternoon"
                          ? "bg-navy-900 text-white border-navy-900 shadow-sm"
                          : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      <Sunset className={`w-3.5 h-3.5 mr-1.5 ${period === "afternoon" ? "text-terracotta-400" : "text-terracotta-500"}`} />
                      {t.afternoon}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => handleTimeSelect(slot)}
                        className={`py-2 px-2.5 rounded-lg text-xs font-semibold border transition text-center ${
                          selectedTime === slot
                            ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                            : "border-blue-200 text-blue-600 hover:bg-blue-50"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setStep("enter-details")}
                    className="w-full py-3 px-4 rounded-lg text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition shadow-md flex items-center justify-center group hover:opacity-95"
                    style={{ backgroundColor: accentColor }}
                  >
                    {pickText(resolvedConfig.ctaInlineLabel, lang)}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Agent Testimonial & Trust Badges Row (12-Month Guarantee, NO Realtor) */}
        <div className="pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 flex items-center space-x-4">
            {resolvedConfig.agentImage ? (
              <img
                src={resolvedConfig.agentImage}
                alt={resolvedConfig.agentName}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 border border-slate-200 shadow-sm"
              />
            ) : (
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-navy-900 shrink-0 border border-slate-200 shadow-sm flex items-center justify-center text-white font-serif font-black text-2xl bg-gradient-to-tr from-navy-900 to-slate-700">
                {resolvedConfig.agentInitials || "JR"}
              </div>
            )}
            <div>
              <p className="font-serif italic text-xs sm:text-sm opacity-85 leading-relaxed mb-1.5">
                &ldquo;{pickText(resolvedConfig.quote, lang)}&rdquo;
              </p>
              <p className="font-bold text-xs sm:text-sm" style={{ color: resolvedStyle.textColor || "#0b1528" }}>
                {resolvedConfig.agentName || "Joel Rubiera"}
              </p>
              <p className="text-[11px] opacity-65">
                {pickText(resolvedConfig.agentRole, lang)}
              </p>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-wrap items-center justify-center md:justify-end gap-6 sm:gap-8 opacity-85">
            <div className="flex flex-col items-center text-center">
              <ShieldCheck className="w-6 h-6 mb-0.5" style={{ color: resolvedStyle.textColor || "#0b1528" }} />
              <span className="text-[9px] uppercase font-bold tracking-tight">
                {pickText(resolvedConfig.warrantyTitle, lang)}
              </span>
              <span className="text-[8px] opacity-75 font-semibold">
                {pickText(resolvedConfig.warrantySub, lang)}
              </span>
            </div>

            {resolvedConfig.showEqualHousingBadge !== false && (
              <div className="flex flex-col items-center text-center">
                <svg
                  className="w-6 h-6 mb-0.5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ color: resolvedStyle.textColor || "#0b1528" }}
                >
                  <path d="M12 2L2 9.5V21h7v-6h6v6h7V9.5L12 2zm0 3.3l5.5 4.125V18.5h-2v-6H8.5v6h-2V9.425L12 5.3z" />
                </svg>
                <span className="text-[9px] uppercase font-bold tracking-tight">{t.equalTitle}</span>
                <span className="text-[8px] opacity-70">{t.equalSub}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
