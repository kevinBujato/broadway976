"use client";

import Link from "next/link";
import {
  LayoutGrid,
  Calendar,
  Users,
  Layers,
  Mail,
  MessageCircle,
  FolderOpen,
  ChevronRight,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { AdminLang, AdminModuleId } from "./adminTypes";

interface AdminTopBarProps {
  lang: AdminLang;
  setLang: (l: AdminLang) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}

export function AdminTopBar({
  lang,
  setLang,
  mobileOpen,
  setMobileOpen,
}: AdminTopBarProps) {
  return (
    <header className="w-full bg-white border-b border-[#EAE4DC] px-4 sm:px-6 py-3 sticky top-0 z-40">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg border border-[#EAE4DC] text-[#3D312A] hover:bg-[#FAF7F2]"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="w-9 h-9 rounded-lg bg-[#7D4028] text-white font-serif font-bold text-lg flex items-center justify-center shrink-0">
            B
          </div>

          <div>
            <span className="block font-sans font-bold text-sm sm:text-base text-[#2B1B12] tracking-tight">
              BOSTON PREMIER LIVING
            </span>
            <p className="text-[11px] text-[#8C7B70] hidden sm:block">
              976 Broadway, Haverhill MA
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2.5">
          {/* Global Language Switcher */}
          <div
            className="inline-flex p-0.5 rounded-lg bg-[#FAF7F2] border border-[#EAE4DC]"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition ${
                lang === "en"
                  ? "bg-white text-[#2B1B12] shadow-2xs border border-[#EAE4DC]"
                  : "text-[#6B5D54] hover:text-[#2B1B12]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("es")}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition ${
                lang === "es"
                  ? "bg-white text-[#2B1B12] shadow-2xs border border-[#EAE4DC]"
                  : "text-[#6B5D54] hover:text-[#2B1B12]"
              }`}
            >
              ES
            </button>
          </div>

          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#F1EAE0] text-[#3D312A] border border-[#EAE4DC] text-xs font-semibold transition"
          >
            <ExternalLink className="w-3.5 h-3.5 mr-1.5 text-[#7D4028]" />
            {lang === "es" ? "Ver Landing" : "View Landing"}
          </Link>
        </div>
      </div>
    </header>
  );
}

interface AdminSidebarProps {
  lang: AdminLang;
  activeModule: AdminModuleId;
  onSelectModule: (mod: AdminModuleId) => void;
  totalLeads: number;
  upcomingVisitsCount: number;
  hotPendingCount: number;
  resourcesCount: number;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}

export default function AdminSidebar({
  lang,
  activeModule,
  onSelectModule,
  totalLeads,
  upcomingVisitsCount,
  hotPendingCount,
  resourcesCount,
  mobileOpen,
  setMobileOpen,
}: AdminSidebarProps) {
  const es = lang === "es";

  const navItems: {
    id: AdminModuleId;
    title: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    {
      id: "dashboard",
      title: "Dashboard",
      subtitle: es ? "Resumen general" : "Overview & metrics",
      icon: LayoutGrid,
    },
    {
      id: "calendar",
      title: es ? "Calendario" : "Calendar",
      subtitle: es ? "Visitas y agenda" : "Visits & schedule",
      icon: Calendar,
      badge: upcomingVisitsCount,
    },
    {
      id: "prospects",
      title: es ? "Prospectos" : "Prospects",
      subtitle: es ? "Directorio de leads" : "Leads directory",
      icon: Users,
      badge: totalLeads,
    },
    {
      id: "landing_builder",
      title: "Landing Page",
      subtitle: es ? "Editor por secciones" : "Section editor",
      icon: Layers,
    },
    {
      id: "email_funnel",
      title: es ? "Embudo de Correos" : "Email Funnel",
      subtitle: es ? "Plantillas y envíos" : "Templates & delivery",
      icon: Mail,
    },
    {
      id: "whatsapp_cloud",
      title: "Meta WhatsApp Cloud",
      subtitle: es ? "Notificaciones API" : "API notifications",
      icon: MessageCircle,
    },
    {
      id: "resources",
      title: es ? "Recursos" : "Resources",
      subtitle: es ? "Imágenes y PDFs" : "Images & PDFs",
      icon: FolderOpen,
      badge: resourcesCount,
    },
  ];

  const handlePick = (id: AdminModuleId) => {
    onSelectModule(id);
    setMobileOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full py-5 px-3.5 bg-white border-r border-[#EAE4DC]">
      <div>
        <div className="px-2.5 mb-3 text-[10px] font-bold uppercase tracking-wider text-[#8C7B70]">
          {es ? "MENÚ" : "MENU"}
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePick(item.id)}
                className={`w-full text-left flex items-center justify-between px-3 py-2.5 rounded-xl transition-all border ${
                  isActive
                    ? "bg-[#F6ECE6] border-[#DFC7B9]"
                    : "bg-transparent border-transparent hover:bg-[#FAF7F2]"
                }`}
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? "bg-[#7D4028] text-white"
                        : "bg-[#F4F0EA] text-[#6B5D54]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`block text-[13px] font-semibold truncate ${
                        isActive ? "text-[#2B1B12]" : "text-[#3D312A]"
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="block text-[11px] text-[#8C7B70] truncate">
                      {item.subtitle}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5 shrink-0 ml-2">
                  {typeof item.badge === "number" && item.badge > 0 && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        isActive
                          ? "bg-[#7D4028] text-white"
                          : "bg-[#F4F0EA] text-[#5C4E45]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-4 h-4 text-[#7D4028]" />}
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Summary Card */}
      <div className="mt-6 bg-[#FAF7F2] rounded-xl p-4 border border-[#EAE4DC]">
        <span className="text-[11px] font-semibold text-[#6B5D54]">
          {es ? "Leads Calientes" : "Hot Leads"}
        </span>
        <p className="text-2xl font-serif font-bold text-[#2B1B12] mt-1">{hotPendingCount}</p>
        <p className="text-[11px] text-[#8C7B70] mt-0.5">
          {es ? "Pendientes de contacto" : "Pending follow-up"}
        </p>
        <button
          type="button"
          onClick={() => handlePick("prospects")}
          className="mt-2.5 text-[11px] font-semibold text-[#7D4028] hover:underline"
        >
          {es ? "Ver prospectos" : "View prospects"} &rarr;
        </button>
      </div>
    </div>
  );

  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-72 h-full shadow-2xl">{sidebarContent}</div>
          <div
            className="flex-1 bg-black/30"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-[61px] h-[calc(100vh-61px)] overflow-y-auto">
          {sidebarContent}
        </div>
      </aside>
    </>
  );
}
