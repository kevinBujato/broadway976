"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Loader2, Calendar, Clock, Phone, ArrowLeft } from "lucide-react";
import { useLanguage, COPY } from "@/lib/i18n";
import { pushGtmEvent } from "@/lib/gtm";

function formatIsoDateLabel(iso: string, lang: "en" | "es"): string {
  const parts = iso.split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return iso;
  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat(lang === "es" ? "es-ES" : "en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(date);
}

interface HeroLeadFormProps {
  initialDate?: string;
  initialTime?: string;
  scheduledDateIso?: string;
  source?: string;
  variant?: "dark" | "light";
  submitLabel?: string;
  disclaimerText?: string;
  formBackgroundColor?: string;
  accentColor?: string;
  onBack?: () => void;
}

export default function HeroLeadForm({
  initialDate = "",
  initialTime = "",
  scheduledDateIso = "",
  source = "Boston Hero Lead Form",
  variant = "dark",
  submitLabel,
  disclaimerText,
  formBackgroundColor = "#0b1528",
  accentColor = "#d95a32",
  onBack,
}: HeroLeadFormProps) {
  const { lang } = useLanguage();
  const t = COPY[lang].form;

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    mortgagePreApproval: "Yes - Pre-Approved",
    preferredDate: initialDate,
    preferredTime: initialTime || "Morning (9:00 AM - 12:00 PM)",
    scheduledDateIso,
    honeypot: "",
  });
  const [todayIso, setTodayIso] = useState("");

  useEffect(() => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    setTodayIso(`${yyyy}-${mm}-${dd}`);
  }, []);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      preferredDate: initialDate || prev.preferredDate,
      preferredTime: initialTime || prev.preferredTime,
      scheduledDateIso: scheduledDateIso || prev.scheduledDateIso,
    }));
  }, [initialDate, initialTime, scheduledDateIso]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverErrorMessage, setServerErrorMessage] = useState("");

  const isLight = variant === "light";

  const validateField = (name: string, value: string) => {
    let err = "";
    if (name === "fullName") {
      if (!value.trim()) err = t.errors.nameRequired;
      else if (value.trim().length < 2) err = t.errors.nameLength;
    } else if (name === "phone") {
      const cleaned = value.replace(/\D/g, "");
      if (!value.trim()) err = t.errors.phoneRequired;
      else if (cleaned.length < 10) err = t.errors.phoneInvalid;
    } else if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) err = t.errors.emailRequired;
      else if (!emailRegex.test(value)) err = t.errors.emailInvalid;
    } else if (name === "scheduledDateIso" && !onBack) {
      if (!value.trim()) err = t.errors.dateRequired;
    }
    setErrors((prev) => ({ ...prev, [name]: err }));
    return err === "";
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setFormData((prev) => ({
      ...prev,
      scheduledDateIso: val,
      preferredDate: val ? formatIsoDateLabel(val, lang) : "",
    }));
    validateField("scheduledDateIso", val);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const isNameValid = validateField("fullName", formData.fullName);
    const isPhoneValid = validateField("phone", formData.phone);
    const isEmailValid = validateField("email", formData.email);
    const isDateValid = onBack ? true : validateField("scheduledDateIso", formData.scheduledDateIso);

    if (!isNameValid || !isPhoneValid || !isEmailValid || !isDateValid) {
      return;
    }

    setIsSubmitting(true);
    setServerErrorMessage("");

    const resolvedPreferredDate =
      formData.preferredDate ||
      (formData.scheduledDateIso ? formatIsoDateLabel(formData.scheduledDateIso, lang) : "");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          preferredDate: resolvedPreferredDate,
          source,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setFormData((prev) => ({ ...prev, preferredDate: resolvedPreferredDate }));
        pushGtmEvent("generate_lead", {
          lead_source: source,
          mortgage_pre_approval: formData.mortgagePreApproval,
          preferred_date: resolvedPreferredDate,
          preferred_time: formData.preferredTime,
          language: lang,
        });
        setSubmitStatus("success");
      } else {
        setSubmitStatus("error");
        setServerErrorMessage(result.message || t.errors.serverGeneric);
      }
    } catch {
      setSubmitStatus("error");
      setServerErrorMessage(t.errors.networkError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerClasses = isLight
    ? "w-full text-slate-800"
    : "w-full text-white rounded-xl p-5 sm:p-6 shadow-xl border border-slate-700/80";

  const resolvedSubmitLabel = submitLabel || t.submitDefault;

  return (
    <div
      className={containerClasses}
      style={!isLight ? { backgroundColor: formBackgroundColor } : undefined}
    >
      {submitStatus === "success" ? (
        <div className="py-4 text-center">
          <div className="w-12 h-12 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className={`text-xl font-serif font-bold mb-1 ${isLight ? "text-navy-900" : "text-white"}`}>
            {t.success.title}
          </h3>
          <p className={`text-xs mb-5 leading-relaxed ${isLight ? "text-slate-600" : "text-slate-300"}`}>
            {t.success.thankYou}{" "}
            <strong className={isLight ? "text-navy-900" : "text-white"}>{formData.fullName}</strong>.{" "}
            {t.success.received}{" "}
            {formData.preferredDate ? (
              <>
                {t.success.forDate}{" "}
                <strong className={isLight ? "text-navy-900" : "text-amber-300"}>
                  {formData.preferredDate}
                  {formData.preferredTime ? ` (${formData.preferredTime})` : ""}
                </strong>
                {" — 976 Broadway, Haverhill, MA"}
              </>
            ) : (
              <strong className={isLight ? "text-navy-900" : "text-white"}>{t.success.forProperty}</strong>
            )}
            .
          </p>

          <div className="flex justify-center">
            <a
              href="tel:6173889697"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-white font-semibold text-xs transition hover:opacity-90 shadow-sm"
              style={{ backgroundColor: accentColor }}
            >
              <Phone className="w-3.5 h-3.5 mr-1.5" /> {t.success.callNow}
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          {onBack && (
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center text-xs font-semibold text-blue-600 hover:text-blue-700 transition"
              >
                <ArrowLeft className="w-3.5 h-3.5 mr-1" /> {t.changeDateTime}
              </button>
              {formData.preferredDate && (
                <span className="text-[11px] font-semibold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full border border-blue-200">
                  {formData.preferredDate} • {formData.preferredTime}
                </span>
              )}
            </div>
          )}

          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              name="honeypot"
              value={formData.honeypot}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {/* Full Name */}
          <div>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder={t.fullNamePlaceholder}
              required
              aria-label={t.fullNamePlaceholder}
              className="w-full px-3.5 py-2.5 rounded bg-white text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500 border border-slate-300"
            />
            {errors.fullName && (
              <p className={`text-[11px] mt-0.5 flex items-center ${isLight ? "text-red-600" : "text-red-400"}`}>
                <AlertCircle className="w-3 h-3 mr-1" /> {errors.fullName}
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder={t.phonePlaceholder}
              required
              aria-label={t.phonePlaceholder}
              className="w-full px-3.5 py-2.5 rounded bg-white text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500 border border-slate-300"
            />
            {errors.phone && (
              <p className={`text-[11px] mt-0.5 flex items-center ${isLight ? "text-red-600" : "text-red-400"}`}>
                <AlertCircle className="w-3 h-3 mr-1" /> {errors.phone}
              </p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={t.emailPlaceholder}
              required
              aria-label={t.emailPlaceholder}
              className="w-full px-3.5 py-2.5 rounded bg-white text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500 border border-slate-300"
            />
            {errors.email && (
              <p className={`text-[11px] mt-0.5 flex items-center ${isLight ? "text-red-600" : "text-red-400"}`}>
                <AlertCircle className="w-3 h-3 mr-1" /> {errors.email}
              </p>
            )}
          </div>

          {/* Visit Date & Preferred Time (shown on Hero form; inline calendar picks slot beforehand) */}
          {!onBack && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label
                  htmlFor="hero-visit-date"
                  className={`flex items-center text-[11px] mb-1 ${
                    isLight ? "text-slate-600 font-medium" : "text-slate-300"
                  }`}
                >
                  <Calendar className="w-3 h-3 mr-1 opacity-80" />
                  {t.visitDateLabel}
                </label>
                <input
                  id="hero-visit-date"
                  type="date"
                  name="scheduledDateIso"
                  min={todayIso}
                  value={formData.scheduledDateIso}
                  onChange={handleDateChange}
                  required
                  aria-label={t.visitDateLabel}
                  className="w-full px-3 py-2 rounded bg-white text-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500 border border-slate-300"
                />
                {errors.scheduledDateIso && (
                  <p className={`text-[11px] mt-0.5 flex items-center ${isLight ? "text-red-600" : "text-red-400"}`}>
                    <AlertCircle className="w-3 h-3 mr-1 shrink-0" /> {errors.scheduledDateIso}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="hero-visit-time"
                  className={`flex items-center text-[11px] mb-1 ${
                    isLight ? "text-slate-600 font-medium" : "text-slate-300"
                  }`}
                >
                  <Clock className="w-3 h-3 mr-1 opacity-80" />
                  {t.visitTimeLabel}
                </label>
                <select
                  id="hero-visit-time"
                  name="preferredTime"
                  value={formData.preferredTime}
                  onChange={handleChange}
                  aria-label={t.visitTimeLabel}
                  className="w-full px-3 py-2 rounded bg-white text-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500 border border-slate-300 cursor-pointer"
                >
                  {t.visitTimeOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Pre-Approval Dropdown */}
          <div>
            <label className={`block text-[11px] mb-1 ${isLight ? "text-slate-600 font-medium" : "text-slate-300"}`}>
              {t.preApprovalLabel}
            </label>
            <select
              name="mortgagePreApproval"
              value={formData.mortgagePreApproval}
              onChange={handleChange}
              aria-label={t.preApprovalLabel}
              className="w-full px-3 py-2 rounded bg-white text-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500 border border-slate-300 cursor-pointer"
            >
              {t.preApprovalOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {serverErrorMessage && (
            <p
              className={`text-[11px] p-2 rounded ${
                isLight ? "text-red-700 bg-red-50 border border-red-200" : "text-red-300 bg-red-950/70"
              }`}
            >
              {serverErrorMessage}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-4 rounded text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition shadow-md flex items-center justify-center disabled:opacity-75 hover:opacity-95"
            style={{ backgroundColor: accentColor }}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" /> {t.submitting}
              </>
            ) : (
              resolvedSubmitLabel
            )}
          </button>

          {/* Disclaimer Text + Legal Links */}
          <p className="text-[9.5px] text-center leading-tight pt-1 text-slate-400">
            {disclaimerText || t.disclaimer}{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-2 hover:text-slate-200 transition"
            >
              {COPY[lang].footer.privacy}
            </Link>{" "}
            •{" "}
            <Link
              href="/terms"
              className="underline underline-offset-2 hover:text-slate-200 transition"
            >
              {COPY[lang].footer.terms}
            </Link>
          </p>
        </form>
      )}
    </div>
  );
}
