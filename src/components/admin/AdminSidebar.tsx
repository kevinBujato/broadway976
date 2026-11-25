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
  RefreshCw,
  ExternalLink,
  AlertTriangle,
  Menu,
  X,
} from "lucide-react";
import { AdminModuleId } from "./adminTypes";

interface AdminTopBarProps {
  loading: boolean;
  onRefresh: () => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}

export function AdminTopBar({
  loading,
  onRefresh,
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

          <div className="w-9 h-9 rounded-lg bg-[#7D4028] text-white font-serif font-black text-lg flex items-center justify-center shadow-xs shrink-0">
            B
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <span className="font-sans font-bold text-sm sm:text-base text-[#2B1B12] tracking-tight">
                BOSTON PREMIER LIVING
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] mr-1"></span>
                En Línea
              </span>
            </div>
            <p className="text-[11px] text-[#8C7B70] hidden sm:block">
              976 Broadway, Haverhill MA • CRM Inmobiliario / Embudo &amp; Constructor
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2.5">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#F1EAE0] text-[#3D312A] border border-[#EAE4DC] text-xs font-semibold transition"
          >
            <ExternalLink className="w-3.5 h-3.5 mr-1.5 text-[#7D4028]" />
            Ver Landing
          </Link>
          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white hover:bg-[#FAF7F2] text-[#3D312A] border border-[#EAE4DC] text-xs font-semibold transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} />
            Sincronizar
          </button>
        </div>
      </div>
    </header>
  );
}

interface AdminSidebarProps {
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
  activeModule,
  onSelectModule,
  totalLeads,
  upcomingVisitsCount,
  hotPendingCount,
  resourcesCount,
  mobileOpen,
  setMobileOpen,
}: AdminSidebarProps) {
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
      subtitle: "KPIs, embudo y resumen",
      icon: LayoutGrid,
    },
    {
      id: "calendar",
      title: "Calendario",
      subtitle: "Agenda y visitas por hora",
      icon: Calendar,
      badge: upcomingVisitsCount,
    },
    {
      id: "prospects",
      title: "Prospectos",
      subtitle: "Directorio, leads y contacto",
      icon: Users,
      badge: totalLeads,
    },
    {
      id: "landing_builder",
      title: "Landing Page",
      subtitle: "Constructor visual por módulos",
      icon: Layers,
    },
    {
      id: "email_funnel",
      title: "Embudo de Correos",
      subtitle: "Plantillas Hot, Warm y Cold",
      icon: Mail,
    },
    {
      id: "whatsapp_cloud",
      title: "Meta WhatsApp Cloud",
      subtitle: "Graph API, plantillas y pruebas",
      icon: MessageCircle,
    },
    {
      id: "resources",
      title: "Recursos",
      subtitle: "Imágenes y PDFs de la landing",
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
        <div className="px-2.5 mb-3 flex items-center space-x-1.5 text-[10px] font-bold uppercase tracking-wider text-[#8C7B70]">
          <span>MÓDULOS DEL CRM</span>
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
                    ? "bg-[#F6ECE6] border-[#DFC7B9] shadow-xs"
                    : "bg-transparent border-transparent hover:bg-[#FAF7F2]"
                }`}
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? "bg-[#7D4028] text-white shadow-xs"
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
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-medium text-[#6B5D54]">Leads Calientes</span>
          {hotPendingCount > 0 ? (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]">
              <AlertTriangle className="w-3 h-3 mr-1" /> {hotPendingCount} alerta{hotPendingCount > 1 ? "s" : ""}
            </span>
          ) : (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#ECFDF5] text-[#047857]">
              Al día
            </span>
          )}
        </div>
        <p className="text-2xl font-serif font-bold text-[#2B1B12]">{hotPendingCount}</p>
        <p className="text-[11px] text-[#8C7B70] mt-1 leading-snug">
          Compradores pre-aprobados o de contado esperando seguimiento.
        </p>
        <button
          type="button"
          onClick={() => handlePick("prospects")}
          className="mt-2.5 text-[11px] font-semibold text-[#7D4028] hover:underline"
        >
          Revisar prospectos &rarr;
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Drawer Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-72 h-full shadow-2xl">{sidebarContent}</div>
          <div
            className="flex-1 bg-black/30 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Desktop Fixed Sidebar Column */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-[61px] h-[calc(100vh-61px)] overflow-y-auto">
          {sidebarContent}
        </div>
      </aside>
    </>
  );
}
