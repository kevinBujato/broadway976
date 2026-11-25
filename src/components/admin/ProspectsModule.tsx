"use client";

import { useState } from "react";
import {
  Search,
  Phone,
  Mail,
  Calendar,
  ExternalLink,
  MessageCircle,
  Download,
  CheckCircle2,
} from "lucide-react";
import { Lead, LeadTemperature } from "./adminTypes";

interface ProspectsModuleProps {
  leads: Lead[];
  onRefresh: () => void;
  whatsappTargetPhone: string;
}

const TEMP_BADGE: Record<LeadTemperature, { label: string; cls: string }> = {
  hot: { label: "🔥 Hot (Caliente)", cls: "bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3]" },
  warm: { label: "🌤️ Warm (Tibio)", cls: "bg-[#FEF6E6] text-[#B45309] border border-[#FDE68A]" },
  cold: { label: "❄️ Cold (Frío)", cls: "bg-[#F0F9FF] text-[#0369A1] border border-[#BAE6FD]" },
};

export default function ProspectsModule({
  leads,
  onRefresh,
  whatsappTargetPhone,
}: ProspectsModuleProps) {
  const [filterTemp, setFilterTemp] = useState<"all" | LeadTemperature>("all");
  const [query, setQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const filtered = leads.filter((l) => {
    if (filterTemp !== "all" && l.temperature !== filterTemp) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        l.fullName.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.phone.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleStatusChange = async (id: string, status: Lead["status"]) => {
    setUpdatingId(id);
    try {
      await fetch("/api/lead", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      onRefresh();
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      "ID",
      "Full Name",
      "Phone",
      "Email",
      "Temperature",
      "Financing",
      "Preferred Date",
      "Preferred Time",
      "Visit Status",
      "CRM Status",
      "Created At",
    ];
    const rows = filtered.map((l) => [
      l.id,
      `"${(l.fullName || "").replace(/"/g, '""')}"`,
      `"${l.phone}"`,
      `"${l.email}"`,
      l.temperature,
      `"${(l.mortgagePreApproval || "").replace(/"/g, '""')}"`,
      `"${l.preferredDate || ""}"`,
      `"${l.preferredTime || ""}"`,
      l.visitStatus || "pending",
      l.status,
      l.createdAt,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `prospects-976-broadway-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const buildWhatsAppUrl = (lead: Lead) => {
    const target = (whatsappTargetPhone || "16173889697").replace(/\D/g, "");
    const msg = [
      `${TEMP_BADGE[lead.temperature].label} — 976 Broadway`,
      `Nombre: ${lead.fullName}`,
      `Tel: ${lead.phone}`,
      `Email: ${lead.email}`,
      `Financiamiento: ${lead.mortgagePreApproval}`,
      `Visita: ${lead.preferredDate || "Por confirmar"} ${lead.preferredTime || ""}`,
    ].join("\n");
    return `https://wa.me/${target}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center text-[11px] font-bold uppercase tracking-wider text-[#8C7B70]">
            <span className="w-2 h-2 rounded-full bg-[#7D4028] mr-2"></span>
            BOSTON PREMIER LIVING • DIRECTORIO CRM
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2B1B12] mt-1">
            Prospectos
          </h1>
          <p className="text-xs sm:text-sm text-[#6B5D54] mt-1">
            Administra tus clientes potenciales, temperatura del embudo, correos automáticos y contacto directo.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center px-4 py-2 rounded-xl bg-white hover:bg-[#FAF7F2] border border-[#EAE4DC] text-[#3D312A] text-xs font-semibold transition self-start sm:self-auto"
        >
          <Download className="w-4 h-4 mr-1.5 text-[#7D4028]" />
          Exportar CSV ({filtered.length})
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-2xl border border-[#EAE4DC] shadow-2xs overflow-hidden">
        <div className="p-4 sm:px-6 border-b border-[#F2EDE6] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#8C7B70] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nombre, correo o teléfono..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-xs text-[#2B1B12] placeholder-[#8C7B70] focus:outline-none focus:ring-2 focus:ring-[#7D4028]/30"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(["all", "hot", "warm", "cold"] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setFilterTemp(tier)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition border ${
                  filterTemp === tier
                    ? "bg-[#7D4028] text-white border-[#7D4028]"
                    : "bg-[#FAF7F2] text-[#5C4E45] border-[#EAE4DC] hover:bg-[#F1EAE0]"
                }`}
              >
                {tier === "all" ? `Todos (${leads.length})` : TEMP_BADGE[tier].label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-[#8C7B70]">
            No se encontraron prospectos con los filtros actuales.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#FAF7F2] text-[#8C7B70] uppercase text-[11px] font-bold border-b border-[#EAE4DC]">
                <tr>
                  <th className="py-3.5 px-5">Prospecto</th>
                  <th className="py-3.5 px-5">Contacto</th>
                  <th className="py-3.5 px-5">Embudo &amp; Financiamiento</th>
                  <th className="py-3.5 px-5">Visita</th>
                  <th className="py-3.5 px-5">Estado CRM</th>
                  <th className="py-3.5 px-5">Correos &amp; WhatsApp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EDE6]">
                {filtered.map((lead) => {
                  const badge = TEMP_BADGE[lead.temperature] || TEMP_BADGE.warm;
                  return (
                    <tr key={lead.id} className="hover:bg-[#FAF7F2]/70 transition-colors">
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-2 font-semibold text-[#2B1B12]">
                          <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                          <span>{lead.fullName}</span>
                        </div>
                        <span className="text-[11px] text-[#8C7B70] block pl-6 mt-0.5">
                          {new Date(lead.createdAt).toLocaleString()}
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex flex-col gap-1 text-xs">
                          <a
                            href={`tel:${lead.phone}`}
                            className="inline-flex items-center font-semibold text-[#7D4028] hover:underline"
                          >
                            <Phone className="w-3.5 h-3.5 mr-1" /> {lead.phone}
                          </a>
                          <a
                            href={`mailto:${lead.email}`}
                            className="inline-flex items-center text-[#5C4E45] hover:underline"
                          >
                            <Mail className="w-3.5 h-3.5 mr-1" /> {lead.email}
                          </a>
                        </div>
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex flex-col items-start gap-1">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${badge.cls}`}>
                            {badge.label}
                          </span>
                          <span className="text-xs text-[#3D312A]">{lead.mortgagePreApproval}</span>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-xs text-[#3D312A]">
                        {lead.preferredDate ? (
                          <span className="inline-flex items-center">
                            <Calendar className="w-3.5 h-3.5 mr-1 text-[#8C7B70]" />
                            {lead.preferredDate} {lead.preferredTime ? `(${lead.preferredTime})` : ""}
                          </span>
                        ) : (
                          <span className="text-[#8C7B70]">Por definir</span>
                        )}
                      </td>
                      <td className="py-4 px-5">
                        <select
                          value={lead.status}
                          disabled={updatingId === lead.id}
                          onChange={(e) =>
                            handleStatusChange(lead.id, e.target.value as Lead["status"])
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#EAE4DC] text-xs font-semibold text-[#2B1B12]"
                        >
                          <option value="new">Nuevo</option>
                          <option value="contacted">Contactado</option>
                          <option value="scheduled">Agendado</option>
                        </select>
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex flex-col items-start gap-1.5 text-xs">
                          {lead.emailPreviewUrl && (
                            <a
                              href={lead.emailPreviewUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center text-[#0369A1] hover:underline font-medium"
                            >
                              Mail Admin <ExternalLink className="w-3 h-3 ml-1" />
                            </a>
                          )}
                          {lead.buyerEmailPreviewUrl && (
                            <a
                              href={lead.buyerEmailPreviewUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center text-[#047857] hover:underline font-medium"
                            >
                              Mail Embudo <ExternalLink className="w-3 h-3 ml-1" />
                            </a>
                          )}
                          <a
                            href={buildWhatsAppUrl(lead)}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#047857] border border-[#A7F3D0] text-[11px] font-bold transition"
                          >
                            <MessageCircle className="w-3 h-3 mr-1" />
                            Notificar WA
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
