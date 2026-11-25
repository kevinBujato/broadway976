"use client";

import {
  Flame,
  Sun,
  Snowflake,
  Users,
  Calendar,
  Layers,
  MessageCircle,
  Mail,
  ArrowRight,
  Clock,
} from "lucide-react";
import { AdminLang, AdminModuleId, Lead } from "./adminTypes";

interface DashboardModuleProps {
  lang: AdminLang;
  leads: Lead[];
  onNavigate: (mod: AdminModuleId) => void;
  whatsappEnabled: boolean;
}

export default function DashboardModule({
  lang,
  leads,
  onNavigate,
  whatsappEnabled,
}: DashboardModuleProps) {
  const es = lang === "es";
  const hotLeads = leads.filter((l) => l.temperature === "hot");
  const warmLeads = leads.filter((l) => l.temperature === "warm");
  const coldLeads = leads.filter((l) => l.temperature === "cold");
  const scheduledVisits = leads.filter(
    (l) => l.scheduledDateIso && l.visitStatus !== "cancelled"
  );

  const total = leads.length || 1;
  const hotPct = Math.round((hotLeads.length / total) * 100);
  const warmPct = Math.round((warmLeads.length / total) * 100);
  const coldPct = Math.round((coldLeads.length / total) * 100);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2B1B12]">
            Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-[#6B5D54] mt-1">
            {es
              ? "Resumen de prospectos, visitas programadas y canales de notificación."
              : "Overview of buyer leads, scheduled tours, and active notification channels."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate("calendar")}
            className="inline-flex items-center px-4 py-2 rounded-xl bg-white hover:bg-[#FAF7F2] border border-[#EAE4DC] text-[#3D312A] text-xs font-semibold transition"
          >
            <Calendar className="w-4 h-4 mr-1.5 text-[#7D4028]" />
            {es ? "Ir al Calendario" : "Open Calendar"}
          </button>
          <button
            type="button"
            onClick={() => onNavigate("landing_builder")}
            className="inline-flex items-center px-4 py-2 rounded-xl bg-[#7D4028] hover:bg-[#66331F] text-white text-xs font-semibold transition"
          >
            <Layers className="w-4 h-4 mr-1.5" />
            {es ? "Editar Landing Page" : "Edit Landing Page"}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-[#EAE4DC]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C7B70]">
              {es ? "Total Prospectos" : "Total Leads"}
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#FAF7F2] text-[#7D4028] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-serif font-bold text-[#2B1B12] mt-3">{leads.length}</p>
          <p className="text-[11px] text-[#8C7B70] mt-1">
            {scheduledVisits.length}{" "}
            {es ? "visitas programadas" : "scheduled property tours"}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#FECDD3]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#BE123C]">
              {es ? "Caliente (Hot)" : "Hot Leads"}
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center">
              <Flame className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-serif font-bold text-[#9F1239] mt-3">{hotLeads.length}</p>
          <p className="text-[11px] text-[#8C7B70] mt-1">
            {es ? "Pre-aprobados o de contado" : "Pre-approved or cash buyers"}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#FDE68A]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
              {es ? "Tibio (Warm)" : "Warm Leads"}
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#FEF6E6] text-[#D97706] flex items-center justify-center">
              <Sun className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-serif font-bold text-[#92400E] mt-3">{warmLeads.length}</p>
          <p className="text-[11px] text-[#8C7B70] mt-1">
            {es ? "En proceso con banco" : "Working with a lender"}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#BAE6FD]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0369A1]">
              {es ? "Frío (Cold)" : "Cold Leads"}
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#F0F9FF] text-[#0284C7] flex items-center justify-center">
              <Snowflake className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-serif font-bold text-[#075985] mt-3">{coldLeads.length}</p>
          <p className="text-[11px] text-[#8C7B70] mt-1">
            {es ? "Requieren asesoría financiera" : "Need financing assistance"}
          </p>
        </div>
      </div>

      {/* Funnel Distribution & Recent Leads Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-[#EAE4DC]">
            <h2 className="font-serif font-bold text-lg text-[#2B1B12] mb-1">
              {es ? "Distribución del Embudo" : "Funnel Breakdown"}
            </h2>
            <p className="text-xs text-[#8C7B70] mb-5">
              {es
                ? "Segmentación por estado de financiamiento seleccionado."
                : "Segmented by financing readiness selected in lead forms."}
            </p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold text-[#3D312A] mb-1">
                  <span className="inline-flex items-center">
                    <span className="w-2 h-2 rounded-full bg-[#E11D48] mr-2"></span>
                    {es ? "Caliente — Pre-aprobados / Contado" : "Hot — Pre-approved / Cash"}
                  </span>
                  <span>{hotPct}%</span>
                </div>
                <div className="h-2 bg-[#F4F0EA] rounded-full overflow-hidden">
                  <div className="h-full bg-[#E11D48] rounded-full" style={{ width: `${hotPct}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-[#3D312A] mb-1">
                  <span className="inline-flex items-center">
                    <span className="w-2 h-2 rounded-full bg-[#D97706] mr-2"></span>
                    {es ? "Tibio — En trámite con banco" : "Warm — Working with lender"}
                  </span>
                  <span>{warmPct}%</span>
                </div>
                <div className="h-2 bg-[#F4F0EA] rounded-full overflow-hidden">
                  <div className="h-full bg-[#D97706] rounded-full" style={{ width: `${warmPct}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-[#3D312A] mb-1">
                  <span className="inline-flex items-center">
                    <span className="w-2 h-2 rounded-full bg-[#0284C7] mr-2"></span>
                    {es ? "Frío — Requiere financiamiento" : "Cold — Financing needed"}
                  </span>
                  <span>{coldPct}%</span>
                </div>
                <div className="h-2 bg-[#F4F0EA] rounded-full overflow-hidden">
                  <div className="h-full bg-[#0284C7] rounded-full" style={{ width: `${coldPct}%` }} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#EAE4DC] space-y-3">
            <h2 className="font-serif font-bold text-lg text-[#2B1B12]">
              {es ? "Canales Configurados" : "Configured Channels"}
            </h2>
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC]">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-[#7D4028]" />
                <div>
                  <span className="block text-xs font-bold text-[#2B1B12]">
                    {es ? "Embudo de Correos" : "Email Funnel"}
                  </span>
                  <span className="text-[11px] text-[#8C7B70]">
                    {es ? "Alertas Admin + Respuesta Comprador" : "Admin alerts & buyer templates"}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("email_funnel")}
                className="text-xs font-semibold text-[#7D4028] hover:underline"
              >
                {es ? "Editar" : "Edit"} &rarr;
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC]">
              <div className="flex items-center space-x-3">
                <MessageCircle className="w-4 h-4 text-[#047857]" />
                <div>
                  <span className="block text-xs font-bold text-[#2B1B12]">
                    Meta WhatsApp Cloud
                  </span>
                  <span className="text-[11px] text-[#8C7B70]">
                    {whatsappEnabled
                      ? es
                        ? "Notificación activa"
                        : "Notifications active"
                      : es
                      ? "Desactivado / Sin credenciales"
                      : "Disabled / Pending credentials"}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("whatsapp_cloud")}
                className="text-xs font-semibold text-[#7D4028] hover:underline"
              >
                {es ? "Configurar" : "Configure"} &rarr;
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-[#EAE4DC] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-serif font-bold text-lg text-[#2B1B12]">
                  {es ? "Últimos Prospectos" : "Recent Inquiries"}
                </h2>
                <p className="text-xs text-[#8C7B70]">
                  {es
                    ? "Registros más recientes recibidos desde el sitio web."
                    : "Most recent leads submitted through the website forms."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("prospects")}
                className="inline-flex items-center text-xs font-semibold text-[#7D4028] hover:underline"
              >
                {es ? "Ver todos" : "View all"} <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </button>
            </div>

            {leads.length === 0 ? (
              <div className="p-10 text-center text-sm text-[#8C7B70] bg-[#FAF7F2] rounded-xl border border-dashed border-[#DFD5CA]">
                {es ? "Aún no hay prospectos registrados." : "No leads recorded yet."}
              </div>
            ) : (
              <div className="divide-y divide-[#F2EDE6]">
                {leads.slice(0, 5).map((lead) => (
                  <div key={lead.id} className="py-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-[#2B1B12] truncate">
                          {lead.fullName}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            lead.temperature === "hot"
                              ? "bg-[#FFF1F2] text-[#BE123C]"
                              : lead.temperature === "warm"
                              ? "bg-[#FEF6E6] text-[#B45309]"
                              : "bg-[#F0F9FF] text-[#0369A1]"
                          }`}
                        >
                          {lead.temperature === "hot"
                            ? es
                              ? "Caliente"
                              : "Hot"
                            : lead.temperature === "warm"
                            ? es
                              ? "Tibio"
                              : "Warm"
                            : es
                            ? "Frío"
                            : "Cold"}
                        </span>
                      </div>
                      <p className="text-xs text-[#8C7B70] truncate mt-0.5">
                        {lead.phone} • {lead.mortgagePreApproval}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="inline-flex items-center text-xs font-medium text-[#3D312A]">
                        <Clock className="w-3 h-3 mr-1 text-[#8C7B70]" />
                        {lead.preferredDate || (es ? "Por agendar" : "Unscheduled")}
                      </span>
                      <span className="block text-[10px] text-[#8C7B70] mt-0.5">
                        {lead.preferredTime || "Flexible"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
