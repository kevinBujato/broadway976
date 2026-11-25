"use client";

import { useState, useMemo } from "react";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  Clock,
  Phone,
  MessageCircle,
  CheckCircle2,
  XCircle,
  X,
} from "lucide-react";
import { AdminLang, AdminModuleId, Lead, VisitStatus } from "./adminTypes";

interface CalendarModuleProps {
  lang: AdminLang;
  leads: Lead[];
  onRefresh: () => void;
  onNavigate: (mod: AdminModuleId) => void;
  whatsappTargetPhone: string;
}

const WEEKDAYS_ES = ["LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB", "DOM"];
const WEEKDAYS_EN = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function CalendarModule({
  lang,
  leads,
  onRefresh,
  onNavigate,
  whatsappTargetPhone,
}: CalendarModuleProps) {
  const es = lang === "es";

  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const todayIso = toIsoDate(today);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedIso, setSelectedIso] = useState(todayIso);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | VisitStatus>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newVisit, setNewVisit] = useState({
    fullName: "",
    phone: "",
    email: "",
    mortgagePreApproval: "Yes - Pre-Approved",
    preferredTime: "11:00 AM (Morning)",
    notes: "",
  });
  const [savingNew, setSavingNew] = useState(false);

  const monthTitle = useMemo(() => {
    const d = new Date(viewYear, viewMonth, 1);
    return d.toLocaleDateString(es ? "es-ES" : "en-US", { month: "long", year: "numeric" });
  }, [viewYear, viewMonth, es]);

  const calendarDays = useMemo(() => {
    const first = new Date(viewYear, viewMonth, 1);
    const last = new Date(viewYear, viewMonth + 1, 0);
    const startOffset = (first.getDay() + 6) % 7;
    const totalCells = Math.ceil((startOffset + last.getDate()) / 7) * 7;

    const cells: (Date | null)[] = [];
    for (let i = 0; i < totalCells; i++) {
      const dayNum = i - startOffset + 1;
      if (dayNum < 1 || dayNum > last.getDate()) {
        cells.push(null);
      } else {
        cells.push(new Date(viewYear, viewMonth, dayNum));
      }
    }
    return cells;
  }, [viewYear, viewMonth]);

  const leadsByDate = useMemo(() => {
    const map: Record<string, Lead[]> = {};
    for (const l of leads) {
      if (l.scheduledDateIso) {
        if (!map[l.scheduledDateIso]) map[l.scheduledDateIso] = [];
        map[l.scheduledDateIso].push(l);
      }
    }
    return map;
  }, [leads]);

  const unscheduledLeads = useMemo(
    () => leads.filter((l) => !l.scheduledDateIso && l.visitStatus !== "cancelled"),
    [leads]
  );

  const dayLeads = leadsByDate[selectedIso] || [];
  const filteredDayLeads = dayLeads.filter((l) => {
    if (statusFilter !== "all" && l.visitStatus !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        l.fullName.toLowerCase().includes(q) ||
        l.phone.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const pendingCount = dayLeads.filter((l) => l.visitStatus === "pending").length;
  const confirmedCount = dayLeads.filter((l) => l.visitStatus === "confirmed").length;
  const completedCount = dayLeads.filter((l) => l.visitStatus === "completed").length;

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    setSelectedIso(todayIso);
  };

  const handleUpdateVisitStatus = async (leadId: string, visitStatus: VisitStatus, dateIso?: string) => {
    setUpdatingId(leadId);
    try {
      const payload: Record<string, string> = { id: leadId, visitStatus };
      if (dateIso) {
        payload.scheduledDateIso = dateIso;
        const [y, m, d] = dateIso.split("-").map(Number);
        const dt = new Date(y, m - 1, d);
        payload.preferredDate = dt.toLocaleDateString("en-US", { month: "short", day: "numeric" });
        payload.status = "scheduled";
      }
      await fetch("/api/lead", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      onRefresh();
    } finally {
      setUpdatingId(null);
    }
  };

  const handleCreateManualVisit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingNew(true);
    try {
      const [y, m, d] = selectedIso.split("-").map(Number);
      const dt = new Date(y, m - 1, d);
      const preferredDate = dt.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newVisit,
          preferredDate,
          scheduledDateIso: selectedIso,
          visitStatus: "confirmed",
          source: "Calendario Admin Manual",
          skipNotifications: true,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setShowAddModal(false);
        setNewVisit({
          fullName: "",
          phone: "",
          email: "",
          mortgagePreApproval: "Yes - Pre-Approved",
          preferredTime: "11:00 AM (Morning)",
          notes: "",
        });
        onRefresh();
      }
    } finally {
      setSavingNew(false);
    }
  };

  const buildWaUrl = (lead: Lead) => {
    const cleanTarget = (whatsappTargetPhone || "16173889697").replace(/\D/g, "");
    const txt = `976 Broadway — ${lead.fullName} (${lead.phone}) • ${lead.preferredDate || selectedIso} ${lead.preferredTime || ""}`;
    return `https://wa.me/${cleanTarget}?text=${encodeURIComponent(txt)}`;
  };

  const weekdays = es ? WEEKDAYS_ES : WEEKDAYS_EN;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2B1B12]">
            {es ? "Calendario" : "Calendar"}
          </h1>
          <p className="text-xs sm:text-sm text-[#6B5D54] mt-1">
            {es
              ? "Visitas programadas por prospectos y recorridos presenciales o virtuales."
              : "Property tours scheduled by leads along with manual tour bookings."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate("prospects")}
            className="inline-flex items-center px-4 py-2 rounded-xl bg-white hover:bg-[#FAF7F2] border border-[#EAE4DC] text-[#3D312A] text-xs font-semibold transition"
          >
            {es ? "Ir a Prospectos" : "View Prospects"} &rarr;
          </button>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center px-4 py-2 rounded-xl bg-[#7D4028] hover:bg-[#66331F] text-white text-xs font-semibold transition"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            {es ? "Agendar Visita" : "Schedule Tour"}
          </button>
        </div>
      </div>

      {/* Main 2-Column Calendar + Day Agenda Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#EAE4DC]">
            {/* Month Controls */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center space-x-2">
                <CalendarIcon className="w-4 h-4 text-[#7D4028]" />
                <span className="font-serif font-bold text-base text-[#2B1B12] capitalize">
                  {monthTitle}
                </span>
              </div>

              <div className="flex items-center space-x-1.5">
                <button
                  type="button"
                  onClick={goToday}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#5C4E45] hover:bg-[#FAF7F2] border border-transparent hover:border-[#EAE4DC] transition"
                >
                  {es ? "Hoy" : "Today"}
                </button>
                <button
                  type="button"
                  onClick={prevMonth}
                  aria-label={es ? "Mes anterior" : "Previous month"}
                  className="p-1.5 rounded-lg text-[#5C4E45] hover:bg-[#FAF7F2] border border-[#EAE4DC]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextMonth}
                  aria-label={es ? "Mes siguiente" : "Next month"}
                  className="p-1.5 rounded-lg text-[#5C4E45] hover:bg-[#FAF7F2] border border-[#EAE4DC]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Weekdays Header */}
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-[#8C7B70] mb-2">
              {weekdays.map((wd) => (
                <div key={wd} className="py-1">
                  {wd}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1.5 text-center">
              {calendarDays.map((dateObj, idx) => {
                if (!dateObj) return <div key={idx} className="h-11" />;
                const iso = toIsoDate(dateObj);
                const isSelected = iso === selectedIso;
                const isToday = iso === todayIso;
                const items = leadsByDate[iso] || [];
                const activeItems = items.filter((i) => i.visitStatus !== "cancelled");
                const hasConfirmed = activeItems.some(
                  (i) => i.visitStatus === "confirmed" || i.visitStatus === "completed"
                );
                const hasPending = activeItems.some((i) => i.visitStatus === "pending");

                return (
                  <button
                    key={iso}
                    type="button"
                    onClick={() => setSelectedIso(iso)}
                    className={`h-11 rounded-xl flex flex-col items-center justify-center transition border ${
                      isSelected
                        ? "bg-[#7D4028] text-white border-[#7D4028] font-bold"
                        : isToday
                        ? "bg-[#FAF7F2] text-[#7D4028] border-[#DFC7B9] font-bold"
                        : "bg-white text-[#3D312A] border-transparent hover:bg-[#FAF7F2]"
                    }`}
                  >
                    <span className="text-xs leading-none">{dateObj.getDate()}</span>
                    {activeItems.length > 0 && (
                      <span className="inline-flex items-center space-x-0.5 mt-1">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isSelected
                              ? "bg-white"
                              : hasConfirmed
                              ? "bg-[#10B981]"
                              : hasPending
                              ? "bg-[#F59E0B]"
                              : "bg-[#8C7B70]"
                          }`}
                        />
                        <span className={`text-[9px] leading-none ${isSelected ? "text-white/90" : "text-[#8C7B70]"}`}>
                          {activeItems.length}
                        </span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-5 pt-4 border-t border-[#F2EDE6] flex items-center justify-between text-[11px] text-[#6B5D54]">
              <span className="inline-flex items-center">
                <span className="w-2 h-2 rounded-full bg-[#F59E0B] mr-1.5"></span>{" "}
                {es ? "Pendiente" : "Pending"}
              </span>
              <span className="inline-flex items-center">
                <span className="w-2 h-2 rounded-full bg-[#10B981] mr-1.5"></span>{" "}
                {es ? "Confirmada" : "Confirmed"}
              </span>
              <span className="inline-flex items-center">
                <span className="w-2 h-2 rounded-full bg-[#7D4028] mr-1.5"></span>{" "}
                {es ? "Seleccionado" : "Selected"}
              </span>
            </div>
          </div>

          {/* Unscheduled Leads Tray */}
          {unscheduledLeads.length > 0 && (
            <div className="bg-white rounded-2xl p-5 border border-[#EAE4DC] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#2B1B12]">
                  {es
                    ? `Por asignar día exacto (${unscheduledLeads.length})`
                    : `Unscheduled leads (${unscheduledLeads.length})`}
                </span>
              </div>
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {unscheduledLeads.map((l) => (
                  <div
                    key={l.id}
                    className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#2B1B12] truncate">{l.fullName}</p>
                      <p className="text-[10px] text-[#8C7B70] truncate">
                        {l.preferredDate || (es ? "Sin fecha" : "No date")} • {l.mortgagePreApproval}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={updatingId === l.id}
                      onClick={() => handleUpdateVisitStatus(l.id, "confirmed", selectedIso)}
                      className="px-2.5 py-1 rounded-lg bg-[#7D4028] hover:bg-[#66331F] text-white text-[10px] font-bold shrink-0 transition"
                    >
                      {es ? `Asignar al ${selectedIso.slice(5)}` : `Assign ${selectedIso.slice(5)}`}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Selected Day Agenda */}
        <div className="xl:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#EAE4DC] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8C7B70]">
                  {es ? "AGENDA DEL DÍA" : "DAY SCHEDULE"}
                </span>
                <div className="flex items-center space-x-2 mt-1">
                  <CalendarIcon className="w-4 h-4 text-[#7D4028]" />
                  <h2 className="font-serif font-bold text-xl text-[#2B1B12]">
                    {selectedIso === todayIso
                      ? `${es ? "HOY" : "TODAY"} • ${selectedIso}`
                      : selectedIso}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center px-3.5 py-2 rounded-xl bg-[#7D4028] hover:bg-[#66331F] text-white text-xs font-semibold transition"
              >
                <Plus className="w-3.5 h-3.5 mr-1.5" />
                {es ? "Nueva cita" : "Add tour"}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-center">
                <span className="block text-[10px] font-bold text-[#8C7B70] uppercase">
                  {es ? "Total Citas" : "Total"}
                </span>
                <span className="block text-xl font-bold text-[#2B1B12] mt-0.5">{dayLeads.length}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#FEF6E6] border border-[#FDE68A] text-center">
                <span className="block text-[10px] font-bold text-[#B45309] uppercase">
                  {es ? "Pendientes" : "Pending"}
                </span>
                <span className="block text-xl font-bold text-[#92400E] mt-0.5">{pendingCount}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-center">
                <span className="block text-[10px] font-bold text-[#047857] uppercase">
                  {es ? "Confirmadas" : "Confirmed"}
                </span>
                <span className="block text-xl font-bold text-[#065F46] mt-0.5">{confirmedCount}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#F4F0EA] border border-[#EAE4DC] text-center">
                <span className="block text-[10px] font-bold text-[#5C4E45] uppercase">
                  {es ? "Completadas" : "Completed"}
                </span>
                <span className="block text-xl font-bold text-[#2B1B12] mt-0.5">{completedCount}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#8C7B70] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    es ? "Buscar cliente, teléfono o correo..." : "Search name, phone, or email..."
                  }
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-xs text-[#2B1B12] placeholder-[#8C7B70] focus:outline-none focus:ring-2 focus:ring-[#7D4028]/30"
                />
              </div>

              <div className="inline-flex p-1 bg-[#FAF7F2] rounded-xl border border-[#EAE4DC] text-[11px] font-semibold">
                {(
                  [
                    { id: "all", label: es ? "Todas" : "All" },
                    { id: "pending", label: es ? "Pendientes" : "Pending" },
                    { id: "confirmed", label: es ? "Confirmadas" : "Confirmed" },
                    { id: "completed", label: es ? "Completadas" : "Completed" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    className={`px-2.5 py-1 rounded-lg transition ${
                      statusFilter === tab.id
                        ? "bg-white text-[#2B1B12] shadow-2xs"
                        : "text-[#6B5D54] hover:text-[#2B1B12]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredDayLeads.length === 0 ? (
              <div className="py-12 px-6 text-center rounded-2xl border border-dashed border-[#DFD5CA] bg-[#FAF7F2]/60">
                <CalendarIcon className="w-8 h-8 text-[#B5A89E] mx-auto mb-2.5" />
                <p className="font-semibold text-sm text-[#2B1B12]">
                  {es ? "No hay visitas programadas para este día" : "No tours scheduled for this day"}
                </p>
                <p className="text-xs text-[#8C7B70] mt-1 mb-4">
                  {es
                    ? "Registra una cita manualmente o selecciona otra fecha en el calendario."
                    : "Add a manual tour booking or pick another date."}
                </p>
                <button
                  type="button"
                  onClick={() => setShowAddModal(true)}
                  className="inline-flex items-center px-4 py-2 rounded-xl bg-white hover:bg-[#FAF7F2] border border-[#EAE4DC] text-xs font-semibold text-[#3D312A] transition"
                >
                  <Plus className="w-3.5 h-3.5 mr-1.5 text-[#7D4028]" />
                  {es ? "Agendar Visita" : "Schedule Tour"}
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredDayLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="p-4 rounded-xl border border-[#EAE4DC] bg-[#FAF7F2]/60 hover:bg-[#FAF7F2] transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm text-[#2B1B12]">{lead.fullName}</span>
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
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            lead.visitStatus === "confirmed"
                              ? "bg-[#ECFDF5] text-[#047857]"
                              : lead.visitStatus === "completed"
                              ? "bg-[#E2E8F0] text-[#334155]"
                              : lead.visitStatus === "cancelled"
                              ? "bg-[#FEE2E2] text-[#B91C1C]"
                              : "bg-[#FEF3C7] text-[#B45309]"
                          }`}
                        >
                          {lead.visitStatus}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B5D54]">
                        <span className="inline-flex items-center font-semibold text-[#7D4028]">
                          <Clock className="w-3.5 h-3.5 mr-1" />
                          {lead.preferredTime || "Flexible"}
                        </span>
                        <a href={`tel:${lead.phone}`} className="inline-flex items-center hover:underline">
                          <Phone className="w-3.5 h-3.5 mr-1" /> {lead.phone}
                        </a>
                        <span>{lead.mortgagePreApproval}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      {lead.visitStatus !== "confirmed" && (
                        <button
                          type="button"
                          disabled={updatingId === lead.id}
                          onClick={() => handleUpdateVisitStatus(lead.id, "confirmed")}
                          className="px-2.5 py-1.5 rounded-lg bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#047857] text-[11px] font-bold transition"
                        >
                          {es ? "Confirmar" : "Confirm"}
                        </button>
                      )}
                      {lead.visitStatus !== "completed" && (
                        <button
                          type="button"
                          disabled={updatingId === lead.id}
                          onClick={() => handleUpdateVisitStatus(lead.id, "completed")}
                          className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#F4F0EA] border border-[#EAE4DC] text-[#3D312A] text-[11px] font-semibold transition"
                        >
                          <CheckCircle2 className="w-3 h-3 mr-1 text-[#047857]" />
                          {es ? "Completar" : "Complete"}
                        </button>
                      )}
                      {lead.visitStatus !== "cancelled" && (
                        <button
                          type="button"
                          disabled={updatingId === lead.id}
                          onClick={() => handleUpdateVisitStatus(lead.id, "cancelled")}
                          className="p-1.5 rounded-lg bg-white hover:bg-[#FFF1F2] border border-[#EAE4DC] text-[#BE123C] transition"
                          title={es ? "Cancelar visita" : "Cancel tour"}
                        >
                          <XCircle className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <a
                        href={buildWaUrl(lead)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-[11px] font-bold transition"
                      >
                        <MessageCircle className="w-3 h-3 mr-1" /> WA
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal: Agendar Visita Manual */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#EAE4DC] shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#F2EDE6] pb-3">
              <div>
                <h3 className="font-serif font-bold text-lg text-[#2B1B12]">
                  {es ? "Agendar Visita Manual" : "Manual Tour Booking"}
                </h3>
                <p className="text-xs text-[#8C7B70]">
                  {es ? "Fecha seleccionada:" : "Selected date:"} {selectedIso}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-lg text-[#8C7B70] hover:bg-[#FAF7F2]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateManualVisit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#3D312A] mb-1">
                  {es ? "Nombre completo *" : "Full Name *"}
                </label>
                <input
                  type="text"
                  required
                  value={newVisit.fullName}
                  onChange={(e) => setNewVisit({ ...newVisit, fullName: e.target.value })}
                  placeholder="Sofia Martinez"
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-sm text-[#2B1B12]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#3D312A] mb-1">
                    {es ? "Teléfono *" : "Phone *"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={newVisit.phone}
                    onChange={(e) => setNewVisit({ ...newVisit, phone: e.target.value })}
                    placeholder="(617) 555-0199"
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-sm text-[#2B1B12]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3D312A] mb-1">
                    {es ? "Correo *" : "Email *"}
                  </label>
                  <input
                    type="email"
                    required
                    value={newVisit.email}
                    onChange={(e) => setNewVisit({ ...newVisit, email: e.target.value })}
                    placeholder="client@email.com"
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-sm text-[#2B1B12]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#3D312A] mb-1">
                    {es ? "Financiamiento" : "Financing"}
                  </label>
                  <select
                    value={newVisit.mortgagePreApproval}
                    onChange={(e) =>
                      setNewVisit({ ...newVisit, mortgagePreApproval: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-xs text-[#2B1B12]"
                  >
                    <option value="Yes - Pre-Approved">Pre-Approved (Hot)</option>
                    <option value="Cash Buyer">Cash Buyer (Hot)</option>
                    <option value="Working with Lender">Working with Lender (Warm)</option>
                    <option value="Need Financing Assistance">Needs Assistance (Cold)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3D312A] mb-1">
                    {es ? "Horario" : "Time Slot"}
                  </label>
                  <select
                    value={newVisit.preferredTime}
                    onChange={(e) => setNewVisit({ ...newVisit, preferredTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-xs text-[#2B1B12]"
                  >
                    <option value="9:00 AM (Morning)">9:00 AM (Morning)</option>
                    <option value="11:00 AM (Morning)">11:00 AM (Morning)</option>
                    <option value="1:30 PM (Afternoon)">1:30 PM (Afternoon)</option>
                    <option value="3:00 PM (Afternoon)">3:00 PM (Afternoon)</option>
                    <option value="5:30 PM (Afternoon)">5:30 PM (Afternoon)</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl border border-[#EAE4DC] text-xs font-semibold text-[#5C4E45]"
                >
                  {es ? "Cancelar" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={savingNew}
                  className="px-4 py-2 rounded-xl bg-[#7D4028] hover:bg-[#66331F] text-white text-xs font-semibold disabled:opacity-60"
                >
                  {savingNew
                    ? es
                      ? "Guardando..."
                      : "Saving..."
                    : es
                    ? "Guardar Visita"
                    : "Save Tour"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
