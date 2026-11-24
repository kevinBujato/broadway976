"use client";

import { useState } from "react";
import { Calendar as CalendarIcon, Clock, CheckCircle2, UserCheck, Key, FileText, ChevronRight } from "lucide-react";

interface TourProcessSectionProps {
  onSelectSlot: (date: string, time: string) => void;
}

export default function TourProcessSection({ onSelectSlot }: TourProcessSectionProps) {
  // Calendar dates matching mockup style
  const dates = [
    { dayName: "Today", dateNum: "Nov 13", dayCode: "THU" },
    { dayName: "Fri", dateNum: "Nov 14", dayCode: "FRI" },
    { dayName: "Sat", dateNum: "Nov 15", dayCode: "SAT", popular: true },
    { dayName: "Sun", dateNum: "Nov 16", dayCode: "SUN", popular: true },
    { dayName: "Mon", dateNum: "Nov 17", dayCode: "MON" },
  ];

  const times = [
    "9:00 AM",
    "11:00 AM",
    "1:00 PM",
    "3:00 PM",
    "5:00 PM",
  ];

  const [selectedDate, setSelectedDate] = useState(dates[2].dateNum);
  const [selectedTime, setSelectedTime] = useState("11:00 AM");

  const steps = [
    {
      num: "01",
      title: "Schedule Your Showing",
      description: "Pick your preferred date & time on our live calendar below for an in-person or live 3D walkthrough.",
      icon: CalendarIcon,
    },
    {
      num: "02",
      title: "Receive Property Dossier",
      description: "Get instant SMS confirmation and an architectural floor plan PDF package with energy ratings.",
      icon: FileText,
    },
    {
      num: "03",
      title: "Tour With Listing Agent",
      description: "Walk every room at 976 Broadway, test the appliances, inspect the walk-up attic, and ask any questions.",
      icon: UserCheck,
    },
    {
      num: "04",
      title: "Claim $15K Credit & Turnkey Keys",
      description: "Lock in your builder closing incentive, finalize pre-approval, and receive your keys with a 6-month warranty.",
      icon: Key,
    },
  ];

  const handleConfirmSlot = () => {
    onSelectSlot(selectedDate, selectedTime);
    const element = document.getElementById("schedule-tour");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="tour-process" className="py-20 bg-cream-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-navy-900/10 text-navy-900 text-xs font-bold uppercase tracking-widest mb-3 border border-navy-900/15">
            <CalendarIcon className="w-3.5 h-3.5 mr-1.5 text-terracotta-500" />
            Simple 4-Step Home Buying Guide
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
            How to Experience 976 Broadway
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            From your first private walk-through to closing day, our seamless process gives you total clarity and zero pressure.
          </p>
        </div>

        {/* 4 Steps Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-md relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif font-black text-2xl text-terracotta-500/80">
                      {step.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-navy-900 text-white flex items-center justify-center">
                      <Icon className="w-5 h-5 text-amber-400" />
                    </div>
                  </div>
                  <h3 className="font-serif font-bold text-lg text-navy-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Calendly-Style Walk-Through Booking Widget (Mockup Recreation) */}
        <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-300 shadow-2xl overflow-hidden">
          <div className="bg-navy-900 px-6 py-5 text-white flex flex-col sm:flex-row justify-between items-center gap-2">
            <div>
              <h3 className="font-serif font-bold text-xl text-white">
                Book Your Private Walk-Through
              </h3>
              <p className="text-xs text-slate-300">
                Select a date and time to meet our licensed agent on-site or via live video
              </p>
            </div>
            <div className="flex items-center text-xs text-amber-400 font-semibold bg-navy-800 px-3 py-1.5 rounded-full border border-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2 animate-ping"></span>
              Private Showing Slots Open
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {/* Date Selector */}
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                1. Select Showing Date:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {dates.map((d, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedDate(d.dateNum)}
                    className={`py-3 px-2 rounded-xl text-center border transition-all ${
                      selectedDate === d.dateNum
                        ? "bg-navy-900 text-white border-navy-900 shadow-md ring-2 ring-terracotta-500"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <span className="block text-[10px] uppercase font-bold text-slate-400 mb-0.5">
                      {d.dayCode}
                    </span>
                    <span className="block font-bold text-sm sm:text-base">
                      {d.dateNum}
                    </span>
                    {d.popular && (
                      <span className="inline-block text-[9px] font-bold text-terracotta-500 bg-terracotta-50 px-1.5 py-0.2 rounded mt-1">
                        Weekend
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Selector */}
            <div className="mb-8">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                2. Select Preferred Time Slot:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {times.map((t, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedTime(t)}
                    className={`py-2.5 px-3 rounded-lg text-xs font-semibold border transition-all flex items-center justify-center ${
                      selectedTime === t
                        ? "bg-terracotta-500 text-white border-terracotta-500 shadow-sm"
                        : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5 mr-1.5 opacity-70" />
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Summary and Confirm Button */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <span className="text-xs text-slate-500">Selected Showing:</span>
                <p className="font-bold text-navy-900 text-sm">
                  {selectedDate} at {selectedTime} • 976 Broadway Haverhill
                </p>
              </div>

              <button
                type="button"
                onClick={handleConfirmSlot}
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center"
              >
                Confirm Time &amp; Fill Info Below
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
