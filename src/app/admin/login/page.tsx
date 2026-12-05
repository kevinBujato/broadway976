"use client";

import { useState, useEffect, FormEvent } from "react";
import Link from "next/link";
import { Lock, User, Eye, EyeOff, ArrowRight, AlertTriangle, Loader2, ArrowLeft } from "lucide-react";

const COPY = {
  es: {
    brandSub: "Acceso Administrativo",
    title: "Iniciar Sesión",
    subtitle: "Ingresa tu usuario y contraseña para administrar leads, citas, correos y diseño de la landing.",
    usernameLabel: "Usuario",
    usernamePlaceholder: "Tu usuario de administrador",
    passwordLabel: "Contraseña",
    passwordPlaceholder: "••••••••••••",
    submit: "Entrar al Panel",
    submitting: "Verificando...",
    backToSite: "Volver a la Landing",
    notConfiguredTitle: "Autenticación pendiente de configurar",
    notConfiguredDesc:
      "Agrega las variables ADMIN_USERNAME y ADMIN_PASSWORD en Vercel (Settings → Environment Variables) o en tu .env.local y reinicia/redespliega.",
    missingFields: "Por favor completa usuario y contraseña.",
    genericError: "No se pudo iniciar sesión. Verifica tus credenciales.",
    networkError: "Error de conexión con el servidor.",
  },
  en: {
    brandSub: "Admin Access",
    title: "Sign In",
    subtitle: "Enter your username and password to manage leads, tours, emails, and landing page settings.",
    usernameLabel: "Username",
    usernamePlaceholder: "Admin username",
    passwordLabel: "Password",
    passwordPlaceholder: "••••••••••••",
    submit: "Sign In to Dashboard",
    submitting: "Verifying...",
    backToSite: "Back to Landing",
    notConfiguredTitle: "Admin authentication not configured",
    notConfiguredDesc:
      "Set ADMIN_USERNAME and ADMIN_PASSWORD in Vercel (Settings → Environment Variables) or .env.local and redeploy.",
    missingFields: "Please enter both username and password.",
    genericError: "Could not sign in. Please check your credentials.",
    networkError: "Network error connecting to the server.",
  },
} as const;

export default function AdminLoginPage() {
  const [lang, setLang] = useState<"es" | "en">("es");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [nextPath, setNextPath] = useState("/admin");
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("admin_lang");
      if (saved === "en" || saved === "es") setLang(saved);
    } catch {
      // ignore storage unavailability
    }

    const params = new URLSearchParams(window.location.search);
    const rawNext = params.get("next") || "";
    if (rawNext.startsWith("/admin") && !rawNext.startsWith("//")) {
      setNextPath(rawNext);
    }

    fetch("/api/admin/auth/login")
      .then((res) => res.json())
      .then((data) => {
        if (typeof data.configured === "boolean") setConfigured(data.configured);
        if (data.authenticated) {
          window.location.replace("/admin");
        }
      })
      .catch(() => {
        // ignore check failure
      });
  }, []);

  const handleSetLang = (next: "es" | "en") => {
    setLang(next);
    try {
      window.localStorage.setItem("admin_lang", next);
    } catch {
      // ignore
    }
  };

  const t = COPY[lang];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password) {
      setError(t.missingFields);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        window.location.assign(nextPath);
        return;
      }

      if (data.code === "AUTH_NOT_CONFIGURED") {
        setConfigured(false);
      }
      setError(data.message || t.genericError);
    } catch {
      setError(t.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2B1B12] flex flex-col justify-between p-4 sm:p-6">
      <div className="max-w-md w-full mx-auto flex items-center justify-between pt-2">
        <Link
          href="/"
          className="inline-flex items-center text-xs font-semibold text-[#6B5D54] hover:text-[#2B1B12] transition"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
          {t.backToSite}
        </Link>

        <div className="inline-flex p-0.5 rounded-lg bg-white border border-[#EAE4DC]">
          <button
            type="button"
            onClick={() => handleSetLang("es")}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold transition ${
              lang === "es"
                ? "bg-[#FAF7F2] text-[#2B1B12] border border-[#EAE4DC]"
                : "text-[#6B5D54] hover:text-[#2B1B12]"
            }`}
          >
            ES
          </button>
          <button
            type="button"
            onClick={() => handleSetLang("en")}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold transition ${
              lang === "en"
                ? "bg-[#FAF7F2] text-[#2B1B12] border border-[#EAE4DC]"
                : "text-[#6B5D54] hover:text-[#2B1B12]"
            }`}
          >
            EN
          </button>
        </div>
      </div>

      <div className="max-w-md w-full mx-auto my-8">
        <div className="bg-white rounded-2xl border border-[#EAE4DC] shadow-sm p-6 sm:p-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-[#7D4028] text-white font-serif font-bold text-xl flex items-center justify-center shrink-0">
              B
            </div>
            <div>
              <span className="block font-sans font-bold text-sm text-[#2B1B12] tracking-tight">
                BOSTON PREMIER LIVING
              </span>
              <span className="block text-xs text-[#8C7B70]">{t.brandSub}</span>
            </div>
          </div>

          <h1 className="font-serif text-2xl font-bold text-[#2B1B12] mb-1.5">{t.title}</h1>
          <p className="text-xs sm:text-sm text-[#6B5D54] leading-relaxed mb-6">{t.subtitle}</p>

          {configured === false && (
            <div className="mb-5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1">
              <div className="flex items-center font-bold">
                <AlertTriangle className="w-4 h-4 mr-1.5 text-amber-600 shrink-0" />
                {t.notConfiguredTitle}
              </div>
              <p className="text-amber-800 leading-relaxed">{t.notConfiguredDesc}</p>
            </div>
          )}

          {error && (
            <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-semibold text-[#3D312A] mb-1.5"
              >
                {t.usernameLabel}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#8C7B70] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={t.usernamePlaceholder}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#EAE4DC] bg-[#FAF7F2]/60 text-sm text-[#2B1B12] placeholder-[#A89B91] focus:outline-none focus:ring-2 focus:ring-[#7D4028]/30 focus:border-[#7D4028]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-[#3D312A] mb-1.5"
              >
                {t.passwordLabel}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#8C7B70] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.passwordPlaceholder}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#EAE4DC] bg-[#FAF7F2]/60 text-sm text-[#2B1B12] placeholder-[#A89B91] focus:outline-none focus:ring-2 focus:ring-[#7D4028]/30 focus:border-[#7D4028]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C7B70] hover:text-[#2B1B12] p-1"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || configured === false}
              className="w-full py-3 px-4 rounded-xl bg-[#7D4028] hover:bg-[#66331F] disabled:opacity-60 text-white font-semibold text-sm transition flex items-center justify-center gap-2 shadow-sm"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t.submitting}</span>
                </>
              ) : (
                <>
                  <span>{t.submit}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      <div className="text-center text-[11px] text-[#8C7B70] pb-2">
        976 Broadway, Haverhill, MA 01832 • Admin Security Gateway
      </div>
    </div>
  );
}
