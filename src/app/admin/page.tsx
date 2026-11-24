"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  Phone,
  Calendar,
  CheckCircle2,
  RefreshCw,
  ExternalLink,
  Flame,
  Sun,
  Snowflake,
  Settings,
  MessageCircle,
  Save,
  Send,
  Users,
  Eye,
  EyeOff,
  Check,
  AlertCircle,
} from "lucide-react";

type LeadTemperature = "hot" | "warm" | "cold";
type WhatsAppProvider = "meta_cloud" | "callmebot" | "twilio" | "webhook";
type MetaMessageType = "template" | "text";

interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  mortgagePreApproval: string;
  temperature: LeadTemperature;
  preferredDate?: string;
  preferredTime?: string;
  createdAt: string;
  source: string;
  emailPreviewUrl?: string;
  buyerEmailPreviewUrl?: string;
  whatsappStatus?: "sent" | "skipped" | "failed";
  whatsappDetail?: string;
}

interface AdminSettings {
  adminEmail: string;
  autoSendAdminEmail: boolean;
  autoSendBuyerEmail: boolean;
  funnelTemplates: {
    hot: { subject: string; body: string };
    warm: { subject: string; body: string };
    cold: { subject: string; body: string };
  };
  whatsapp: {
    enabled: boolean;
    provider: WhatsAppProvider;
    recipientPhone: string;
    apiKey: string;
    accountSid: string;
    authToken: string;
    fromNumber: string;
    metaPhoneNumberId: string;
    metaWabaId: string;
    metaAccessToken: string;
    metaApiVersion: string;
    metaMessageType: MetaMessageType;
    metaTemplateName: string;
    metaTemplateLanguage: string;
    metaIncludeTemplateParams: boolean;
    webhookUrl: string;
  };
}

const TEMP_STYLES: Record<LeadTemperature, { label: string; badge: string }> = {
  hot: {
    label: "🔥 Hot (Caliente)",
    badge: "bg-rose-500/15 text-rose-300 border border-rose-500/40",
  },
  warm: {
    label: "🌤️ Warm (Tibio)",
    badge: "bg-amber-500/15 text-amber-300 border border-amber-500/40",
  },
  cold: {
    label: "❄️ Cold (Frío)",
    badge: "bg-sky-500/15 text-sky-300 border border-sky-500/40",
  },
};

export default function AdminPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"leads" | "settings">("leads");
  const [tempFilter, setTempFilter] = useState<"all" | LeadTemperature>("all");

  const [settings, setSettings] = useState<AdminSettings | null>(null);
  const [activeTemplateTab, setActiveTemplateTab] = useState<LeadTemperature>("hot");
  const [savingSettings, setSavingSettings] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<string>("");
  const [testingFlow, setTestingFlow] = useState(false);
  const [showMetaToken, setShowMetaToken] = useState(false);
  const [testingWhatsApp, setTestingWhatsApp] = useState(false);
  const [waTestResult, setWaTestResult] = useState<{
    status: string;
    detail: string;
    rawResponse?: unknown;
  } | null>(null);
  const [testResult, setTestResult] = useState<{
    emailPreviewUrl?: string;
    buyerEmailPreviewUrl?: string;
    whatsappDetail?: string;
    whatsappStatus?: string;
  } | null>(null);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/lead");
      const data = await res.json();
      if (data.success) {
        setLeads(data.leads || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/settings");
      const data = await res.json();
      if (data.success) {
        setSettings(data.settings);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLeads();
    fetchSettings();
  }, []);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSavingSettings(true);
    setSaveFeedback("");
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (data.success) {
        setSettings(data.settings);
        setSaveFeedback("Settings saved successfully!");
      } else {
        setSaveFeedback(data.message || "Error saving settings");
      }
    } catch {
      setSaveFeedback("Network error saving settings");
    } finally {
      setSavingSettings(false);
    }
  };

  const handleTestLeadFlow = async (testTemp: LeadTemperature) => {
    setTestingFlow(true);
    setTestResult(null);
    const financingByTemp: Record<LeadTemperature, string> = {
      hot: "Yes - Pre-Approved",
      warm: "Working with Lender",
      cold: "Need Financing Assistance",
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: `Test Buyer (${testTemp.toUpperCase()})`,
          email: settings?.adminEmail || "test@example.com",
          phone: "6175550199",
          mortgagePreApproval: financingByTemp[testTemp],
          preferredDate: "Nov 26",
          preferredTime: "11:00 AM (Morning)",
          source: "Admin Funnel Test",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setTestResult({
          emailPreviewUrl: data.emailPreviewUrl,
          buyerEmailPreviewUrl: data.buyerEmailPreviewUrl,
          whatsappStatus: data.whatsappStatus,
          whatsappDetail: data.whatsappDetail,
        });
        fetchLeads();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setTestingFlow(false);
    }
  };

  const handleTestWhatsApp = async () => {
    if (!settings) return;
    setTestingWhatsApp(true);
    setWaTestResult(null);
    try {
      const res = await fetch("/api/whatsapp/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ whatsapp: settings.whatsapp }),
      });
      const data = await res.json();
      setWaTestResult({
        status: data.status || (data.success ? "sent" : "failed"),
        detail: data.detail || "No response detail",
        rawResponse: data.rawResponse,
      });
    } catch {
      setWaTestResult({
        status: "failed",
        detail: "Network error reaching /api/whatsapp/test",
      });
    } finally {
      setTestingWhatsApp(false);
    }
  };

  const buildWhatsAppShareUrl = (lead: Lead) => {
    const targetPhone = (settings?.whatsapp.recipientPhone || "16173889697").replace(/\D/g, "");
    const text = [
      `${TEMP_STYLES[lead.temperature].label} — 976 Broadway`,
      `Name: ${lead.fullName}`,
      `Phone: ${lead.phone}`,
      `Email: ${lead.email}`,
      `Financing: ${lead.mortgagePreApproval}`,
      `Tour: ${lead.preferredDate ? `${lead.preferredDate} (${lead.preferredTime || "Flexible"})` : "Immediate"}`,
    ].join("\n");
    return `https://wa.me/${targetPhone}?text=${encodeURIComponent(text)}`;
  };

  const filteredLeads =
    tempFilter === "all" ? leads : leads.filter((l) => l.temperature === tempFilter);

  const hotCount = leads.filter((l) => l.temperature === "hot").length;
  const warmCount = leads.filter((l) => l.temperature === "warm").length;
  const coldCount = leads.filter((l) => l.temperature === "cold").length;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800 gap-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center text-sm text-terracotta-500 hover:text-terracotta-400 mb-2 font-medium"
            >
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Landing Page
            </Link>
            <h1 className="text-3xl font-serif font-bold text-white tracking-tight">
              Lead Management &amp; Funnel Automation
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              976 Broadway, Haverhill MA • Automated Hot / Warm / Cold Emails &amp; WhatsApp Alerts
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <div className="inline-flex p-1 bg-slate-800 rounded-lg border border-slate-700">
              <button
                type="button"
                onClick={() => setActiveTab("leads")}
                className={`inline-flex items-center px-3.5 py-2 rounded-md text-xs font-semibold transition ${
                  activeTab === "leads"
                    ? "bg-terracotta-500 text-white shadow-sm"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Users className="w-3.5 h-3.5 mr-1.5" />
                Prospects ({leads.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("settings")}
                className={`inline-flex items-center px-3.5 py-2 rounded-md text-xs font-semibold transition ${
                  activeTab === "settings"
                    ? "bg-terracotta-500 text-white shadow-sm"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Settings className="w-3.5 h-3.5 mr-1.5" />
                Funnel &amp; WhatsApp Config
              </button>
            </div>

            <button
              onClick={fetchLeads}
              className="inline-flex items-center px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold transition-colors border border-slate-700"
            >
              <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 mb-8">
          <div className="bg-slate-800/60 p-5 rounded-xl border border-slate-700/60">
            <span className="text-slate-400 text-xs uppercase tracking-wider font-semibold">Total Inquiries</span>
            <p className="text-3xl font-bold text-white mt-2">{leads.length}</p>
          </div>
          <div className="bg-slate-800/60 p-5 rounded-xl border border-rose-500/30">
            <span className="text-rose-300 text-xs uppercase tracking-wider font-semibold flex items-center">
              <Flame className="w-3.5 h-3.5 mr-1" /> Hot (Caliente)
            </span>
            <p className="text-3xl font-bold text-rose-400 mt-2">{hotCount}</p>
            <span className="text-[11px] text-slate-400">Pre-Approved / Cash Buyer</span>
          </div>
          <div className="bg-slate-800/60 p-5 rounded-xl border border-amber-500/30">
            <span className="text-amber-300 text-xs uppercase tracking-wider font-semibold flex items-center">
              <Sun className="w-3.5 h-3.5 mr-1" /> Warm (Tibio)
            </span>
            <p className="text-3xl font-bold text-amber-400 mt-2">{warmCount}</p>
            <span className="text-[11px] text-slate-400">Working with Lender</span>
          </div>
          <div className="bg-slate-800/60 p-5 rounded-xl border border-sky-500/30">
            <span className="text-sky-300 text-xs uppercase tracking-wider font-semibold flex items-center">
              <Snowflake className="w-3.5 h-3.5 mr-1" /> Cold (Frío)
            </span>
            <p className="text-3xl font-bold text-sky-400 mt-2">{coldCount}</p>
            <span className="text-[11px] text-slate-400">Needs Financing Assistance</span>
          </div>
        </div>

        {activeTab === "leads" ? (
          <div className="bg-slate-800/40 rounded-xl border border-slate-700/70 overflow-hidden shadow-xl">
            <div className="px-6 py-4 border-b border-slate-700/70 flex flex-wrap justify-between items-center gap-3">
              <h2 className="text-lg font-semibold text-white">Registered Prospects</h2>
              <div className="flex flex-wrap items-center gap-2">
                {(["all", "hot", "warm", "cold"] as const).map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setTempFilter(filter)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition border ${
                      tempFilter === filter
                        ? "bg-white text-slate-900 border-white"
                        : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
                    }`}
                  >
                    {filter === "all" ? "All Leads" : TEMP_STYLES[filter].label}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="p-12 text-center text-slate-400">Loading inquiries...</div>
            ) : filteredLeads.length === 0 ? (
              <div className="p-12 text-center text-slate-400">
                <p className="text-lg font-medium text-slate-300">No inquiries in this view</p>
                <p className="text-sm mt-1">
                  Submit a tour request from the landing page or run a test from &ldquo;Funnel &amp; WhatsApp Config&rdquo;.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                  <thead className="bg-slate-800 text-slate-400 uppercase text-xs font-semibold">
                    <tr>
                      <th className="py-3.5 px-5">Prospect Name</th>
                      <th className="py-3.5 px-5">Contact</th>
                      <th className="py-3.5 px-5">Funnel &amp; Financing</th>
                      <th className="py-3.5 px-5">Preferred Tour</th>
                      <th className="py-3.5 px-5">Automated Emails</th>
                      <th className="py-3.5 px-5">WhatsApp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/60">
                    {filteredLeads.map((lead) => {
                      const style = TEMP_STYLES[lead.temperature] || TEMP_STYLES.warm;
                      return (
                        <tr key={lead.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="py-4 px-5 font-medium text-white">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                              <span>{lead.fullName}</span>
                            </div>
                            <span className="text-[11px] text-slate-500 block mt-0.5 pl-6">
                              {new Date(lead.createdAt).toLocaleString()}
                            </span>
                          </td>
                          <td className="py-4 px-5">
                            <div className="flex flex-col gap-1">
                              <a
                                href={`tel:${lead.phone}`}
                                className="inline-flex items-center text-terracotta-400 hover:underline text-xs"
                              >
                                <Phone className="w-3.5 h-3.5 mr-1" /> {lead.phone}
                              </a>
                              <a
                                href={`mailto:${lead.email}`}
                                className="inline-flex items-center text-slate-400 hover:text-white text-xs"
                              >
                                <Mail className="w-3.5 h-3.5 mr-1" /> {lead.email}
                              </a>
                            </div>
                          </td>
                          <td className="py-4 px-5">
                            <div className="flex flex-col items-start gap-1.5">
                              <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${style.badge}`}>
                                {style.label}
                              </span>
                              <span className="text-xs text-slate-300">{lead.mortgagePreApproval}</span>
                            </div>
                          </td>
                          <td className="py-4 px-5">
                            {lead.preferredDate ? (
                              <span className="inline-flex items-center text-slate-300 text-xs">
                                <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400 shrink-0" />
                                {lead.preferredDate} {lead.preferredTime ? `(${lead.preferredTime})` : ""}
                              </span>
                            ) : (
                              <span className="text-slate-500 text-xs">Immediate / Flexible</span>
                            )}
                          </td>
                          <td className="py-4 px-5">
                            <div className="flex flex-col gap-1 text-xs">
                              {lead.emailPreviewUrl ? (
                                <a
                                  href={lead.emailPreviewUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center text-cyan-400 hover:underline"
                                >
                                  Admin Mail <ExternalLink className="w-3 h-3 ml-1" />
                                </a>
                              ) : (
                                <span className="text-slate-500">Admin: Sent</span>
                              )}
                              {lead.buyerEmailPreviewUrl ? (
                                <a
                                  href={lead.buyerEmailPreviewUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center text-emerald-400 hover:underline"
                                >
                                  Buyer Funnel Mail <ExternalLink className="w-3 h-3 ml-1" />
                                </a>
                              ) : (
                                <span className="text-slate-500">Buyer: Queued</span>
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-5">
                            <div className="flex flex-col items-start gap-1.5">
                              <a
                                href={buildWhatsAppShareUrl(lead)}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center px-2.5 py-1 rounded-md bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 text-xs font-semibold transition"
                              >
                                <MessageCircle className="w-3.5 h-3.5 mr-1" />
                                Notify / Open WA
                              </a>
                              {lead.whatsappStatus && (
                                <span className="text-[10px] text-slate-400">
                                  Auto: {lead.whatsappStatus}
                                </span>
                              )}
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
        ) : (
          /* FUNNEL & WHATSAPP SETTINGS PANEL */
          settings && (
            <form onSubmit={handleSaveSettings} className="space-y-8">
              {/* 1. Email Delivery & Auto-Responder Settings */}
              <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700 pb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-white">
                      1. Automated Lead &amp; Funnel Emails
                    </h2>
                    <p className="text-xs text-slate-400">
                      Triggered instantly on form submission: alerts the Admin and sends a tailored email to the Buyer based on Hot / Warm / Cold status.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Admin Notification Email (Receives all new leads)
                    </label>
                    <input
                      type="email"
                      value={settings.adminEmail}
                      onChange={(e) => setSettings({ ...settings, adminEmail: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                      required
                    />
                  </div>

                  <div className="flex flex-col justify-center space-y-3">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.autoSendAdminEmail}
                        onChange={(e) =>
                          setSettings({ ...settings, autoSendAdminEmail: e.target.checked })
                        }
                        className="w-4 h-4 accent-terracotta-500 rounded"
                      />
                      <span className="text-sm text-slate-200">
                        Send immediate alert email to Admin on every new lead
                      </span>
                    </label>

                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.autoSendBuyerEmail}
                        onChange={(e) =>
                          setSettings({ ...settings, autoSendBuyerEmail: e.target.checked })
                        }
                        className="w-4 h-4 accent-terracotta-500 rounded"
                      />
                      <span className="text-sm text-slate-200">
                        Send personalized funnel email to Buyer (Hot / Warm / Cold)
                      </span>
                    </label>
                  </div>
                </div>

                {/* Funnel Template Editor */}
                <div className="pt-4 border-t border-slate-700/80">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex flex-wrap gap-2">
                      {(["hot", "warm", "cold"] as LeadTemperature[]).map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setActiveTemplateTab(tier)}
                          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition border ${
                            activeTemplateTab === tier
                              ? TEMP_STYLES[tier].badge
                              : "bg-slate-900 text-slate-400 border-slate-700 hover:text-white"
                          }`}
                        >
                          {TEMP_STYLES[tier].label}
                        </button>
                      ))}
                    </div>
                    <span className="text-[11px] text-slate-400">
                      Variables: <code className="text-amber-300">{"{{fullName}}"}</code>,{" "}
                      <code className="text-amber-300">{"{{financing}}"}</code>,{" "}
                      <code className="text-amber-300">{"{{tourSlot}}"}</code>,{" "}
                      <code className="text-amber-300">{"{{phone}}"}</code>
                    </span>
                  </div>

                  <div className="space-y-3 bg-slate-900/70 p-4 rounded-xl border border-slate-700">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">
                        Email Subject ({activeTemplateTab.toUpperCase()} Buyer)
                      </label>
                      <input
                        type="text"
                        value={settings.funnelTemplates[activeTemplateTab].subject}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            funnelTemplates: {
                              ...settings.funnelTemplates,
                              [activeTemplateTab]: {
                                ...settings.funnelTemplates[activeTemplateTab],
                                subject: e.target.value,
                              },
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">
                        Email Body ({activeTemplateTab.toUpperCase()} Buyer)
                      </label>
                      <textarea
                        rows={7}
                        value={settings.funnelTemplates[activeTemplateTab].body}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            funnelTemplates: {
                              ...settings.funnelTemplates,
                              [activeTemplateTab]: {
                                ...settings.funnelTemplates[activeTemplateTab],
                                body: e.target.value,
                              },
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm font-sans leading-relaxed"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Automatic WhatsApp Notification Settings */}
              <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-700 pb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-white flex items-center">
                      <MessageCircle className="w-5 h-5 mr-2 text-emerald-400" />
                      2. Automatic WhatsApp Lead Notifications
                    </h2>
                    <p className="text-xs text-slate-400">
                      Automatically push a WhatsApp alert to your phone whenever a prospect submits the form.
                    </p>
                  </div>

                  <label className="inline-flex items-center space-x-2.5 cursor-pointer bg-slate-900 px-3.5 py-2 rounded-lg border border-slate-700">
                    <input
                      type="checkbox"
                      checked={settings.whatsapp.enabled}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          whatsapp: { ...settings.whatsapp, enabled: e.target.checked },
                        })
                      }
                      className="w-4 h-4 accent-emerald-500 rounded"
                    />
                    <span className="text-xs font-bold text-white">Enable Auto WhatsApp Push</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      WhatsApp Provider
                    </label>
                    <select
                      value={settings.whatsapp.provider}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          whatsapp: {
                            ...settings.whatsapp,
                            provider: e.target.value as WhatsAppProvider,
                          },
                        })
                      }
                      className="w-full px-3 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-sm"
                    >
                      <option value="meta_cloud">Meta WhatsApp Cloud API (Official)</option>
                      <option value="callmebot">CallMeBot (Free Personal Alert)</option>
                      <option value="twilio">Twilio WhatsApp API</option>
                      <option value="webhook">Custom Webhook (Make / Zapier / n8n)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Destination WhatsApp Number (country code + number, e.g. 16173889697)
                    </label>
                    <input
                      type="text"
                      value={settings.whatsapp.recipientPhone}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          whatsapp: { ...settings.whatsapp, recipientPhone: e.target.value },
                        })
                      }
                      placeholder="16173889697"
                      className="w-full px-3 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-sm"
                    />
                  </div>
                </div>

                {settings.whatsapp.provider === "callmebot" && (
                  <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-700 space-y-3">
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong>Free CallMeBot Setup:</strong> Add CallMeBot to your phone contacts and send{" "}
                      <code className="text-emerald-300">I allow callmebot to send me messages</code> via WhatsApp to get your API Key, then paste it below:
                    </p>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">
                        CallMeBot API Key
                      </label>
                      <input
                        type="text"
                        value={settings.whatsapp.apiKey}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            whatsapp: { ...settings.whatsapp, apiKey: e.target.value },
                          })
                        }
                        placeholder="e.g. 1234567"
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm"
                      />
                    </div>
                  </div>
                )}

                {settings.whatsapp.provider === "meta_cloud" && (
                  <div className="bg-slate-900/70 p-5 rounded-xl border border-emerald-500/30 space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                          Meta Graph API Configuration
                        </span>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Connects directly to <code className="text-slate-300">https://graph.facebook.com/{settings.whatsapp.metaApiVersion || "v21.0"}/&lt;Phone-Number-ID&gt;/messages</code>
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={testingWhatsApp}
                        onClick={handleTestWhatsApp}
                        className="inline-flex items-center px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition shadow-sm disabled:opacity-50 self-start sm:self-auto"
                      >
                        <Send className="w-3.5 h-3.5 mr-1.5" />
                        {testingWhatsApp ? "Sending Test..." : "Send Test WhatsApp Now"}
                      </button>
                    </div>

                    {/* Credentials Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          Phone Number ID <span className="text-rose-400">*</span>
                        </label>
                        <input
                          type="text"
                          value={settings.whatsapp.metaPhoneNumberId}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              whatsapp: { ...settings.whatsapp, metaPhoneNumberId: e.target.value },
                            })
                          }
                          placeholder="e.g. 429105829104215"
                          className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          WhatsApp Business Account ID (WABA)
                        </label>
                        <input
                          type="text"
                          value={settings.whatsapp.metaWabaId}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              whatsapp: { ...settings.whatsapp, metaWabaId: e.target.value },
                            })
                          }
                          placeholder="Optional reference ID"
                          className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          Graph API Version
                        </label>
                        <select
                          value={settings.whatsapp.metaApiVersion}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              whatsapp: { ...settings.whatsapp, metaApiVersion: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm font-mono"
                        >
                          <option value="v21.0">v21.0 (Latest)</option>
                          <option value="v20.0">v20.0</option>
                          <option value="v19.0">v19.0</option>
                        </select>
                      </div>
                    </div>

                    {/* Access Token */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Permanent / System User Access Token <span className="text-rose-400">*</span>
                      </label>
                      <div className="relative flex items-center">
                        <input
                          type={showMetaToken ? "text" : "password"}
                          value={settings.whatsapp.metaAccessToken}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              whatsapp: { ...settings.whatsapp, metaAccessToken: e.target.value },
                            })
                          }
                          placeholder="EAAG..."
                          className="w-full px-3 py-2 pr-10 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => setShowMetaToken(!showMetaToken)}
                          aria-label={showMetaToken ? "Hide token" : "Show token"}
                          className="absolute right-2.5 text-slate-400 hover:text-white"
                        >
                          {showMetaToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Message Mode: Template vs Free-Form Text */}
                    <div className="pt-3 border-t border-slate-800 space-y-3">
                      <span className="block text-xs font-semibold text-slate-300">
                        Outbound Message Format
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setSettings({
                              ...settings,
                              whatsapp: { ...settings.whatsapp, metaMessageType: "template" },
                            })
                          }
                          className={`p-3 rounded-lg border text-left transition ${
                            settings.whatsapp.metaMessageType === "template"
                              ? "bg-emerald-950/60 border-emerald-500 text-white"
                              : "bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white"
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span>Approved Template (Recommended)</span>
                            {settings.whatsapp.metaMessageType === "template" && (
                              <Check className="w-4 h-4 text-emerald-400" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 mt-1">
                            Works 24/7 even outside Meta&apos;s 24-hour customer service window.
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setSettings({
                              ...settings,
                              whatsapp: { ...settings.whatsapp, metaMessageType: "text" },
                            })
                          }
                          className={`p-3 rounded-lg border text-left transition ${
                            settings.whatsapp.metaMessageType === "text"
                              ? "bg-emerald-950/60 border-emerald-500 text-white"
                              : "bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white"
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span>Free-Form Text Message</span>
                            {settings.whatsapp.metaMessageType === "text" && (
                              <Check className="w-4 h-4 text-emerald-400" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 mt-1">
                            Sends full lead details directly; requires an active 24h chat window.
                          </p>
                        </button>
                      </div>

                      {settings.whatsapp.metaMessageType === "template" && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                          <div>
                            <label className="block text-xs font-semibold text-slate-400 mb-1">
                              Template Name
                            </label>
                            <input
                              type="text"
                              value={settings.whatsapp.metaTemplateName}
                              onChange={(e) =>
                                setSettings({
                                  ...settings,
                                  whatsapp: { ...settings.whatsapp, metaTemplateName: e.target.value },
                                })
                              }
                              placeholder="hello_world or new_lead_alert"
                              className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-slate-400 mb-1">
                              Template Language Code
                            </label>
                            <input
                              type="text"
                              value={settings.whatsapp.metaTemplateLanguage}
                              onChange={(e) =>
                                setSettings({
                                  ...settings,
                                  whatsapp: {
                                    ...settings.whatsapp,
                                    metaTemplateLanguage: e.target.value,
                                  },
                                })
                              }
                              placeholder="en_US or es"
                              className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm font-mono"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <label className="flex items-start space-x-2.5 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={settings.whatsapp.metaIncludeTemplateParams}
                                onChange={(e) =>
                                  setSettings({
                                    ...settings,
                                    whatsapp: {
                                      ...settings.whatsapp,
                                      metaIncludeTemplateParams: e.target.checked,
                                    },
                                  })
                                }
                                className="w-4 h-4 mt-0.5 accent-emerald-500 rounded"
                              />
                              <span className="text-xs text-slate-300 leading-relaxed">
                                Pass 5 dynamic lead parameters (<code className="text-amber-300">{"{{1}}"}</code> Temp,{" "}
                                <code className="text-amber-300">{"{{2}}"}</code> Name,{" "}
                                <code className="text-amber-300">{"{{3}}"}</code> Phone,{" "}
                                <code className="text-amber-300">{"{{4}}"}</code> Financing,{" "}
                                <code className="text-amber-300">{"{{5}}"}</code> Tour Slot).{" "}
                                <span className="text-slate-400">
                                  (Leave unchecked when testing with Meta&apos;s default <code>hello_world</code> template).
                                </span>
                              </span>
                            </label>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Test Result Banner */}
                    {waTestResult && (
                      <div
                        className={`p-3.5 rounded-lg border text-xs space-y-1.5 ${
                          waTestResult.status === "sent"
                            ? "bg-emerald-950/70 border-emerald-500/50 text-emerald-200"
                            : "bg-rose-950/70 border-rose-500/50 text-rose-200"
                        }`}
                      >
                        <div className="flex items-center font-bold">
                          {waTestResult.status === "sent" ? (
                            <CheckCircle2 className="w-4 h-4 mr-1.5 text-emerald-400" />
                          ) : (
                            <AlertCircle className="w-4 h-4 mr-1.5 text-rose-400" />
                          )}
                          <span>WhatsApp Test Status: {waTestResult.status.toUpperCase()}</span>
                        </div>
                        <p className="font-mono text-[11px] break-all">{waTestResult.detail}</p>
                      </div>
                    )}

                    {/* Quick Meta Developer Portal Guide */}
                    <div className="bg-slate-950/60 p-3.5 rounded-lg border border-slate-800 text-[11px] text-slate-400 space-y-1">
                      <p className="font-semibold text-slate-200">
                        Quick Setup in Meta for Developers (developers.facebook.com):
                      </p>
                      <p>1. Create an App (Business type) &rarr; Add <strong>WhatsApp</strong> product &rarr; Open <strong>API Setup</strong>.</p>
                      <p>2. Copy the <strong>Phone Number ID</strong> and <strong>Access Token</strong> (for production, generate a permanent System User Token in Business Manager).</p>
                      <p>3. In sandbox mode, add your <strong>Destination WhatsApp Number</strong> under &ldquo;To&rdquo; and verify the 5-digit OTP code on WhatsApp.</p>
                      <p>4. Test immediately with <code className="text-emerald-300">hello_world</code> (<code className="text-emerald-300">en_US</code>), then create a 5-variable template in WhatsApp Manager for full lead alerts.</p>
                    </div>
                  </div>
                )}

                {settings.whatsapp.provider === "twilio" && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900/70 p-4 rounded-xl border border-slate-700">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">
                        Twilio Account SID
                      </label>
                      <input
                        type="text"
                        value={settings.whatsapp.accountSid}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            whatsapp: { ...settings.whatsapp, accountSid: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">
                        Twilio Auth Token
                      </label>
                      <input
                        type="password"
                        value={settings.whatsapp.authToken}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            whatsapp: { ...settings.whatsapp, authToken: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">
                        Twilio From Number
                      </label>
                      <input
                        type="text"
                        value={settings.whatsapp.fromNumber}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            whatsapp: { ...settings.whatsapp, fromNumber: e.target.value },
                          })
                        }
                        placeholder="14155238886"
                        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm"
                      />
                    </div>
                  </div>
                )}

                {settings.whatsapp.provider === "webhook" && (
                  <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-700">
                    <label className="block text-xs font-semibold text-slate-400 mb-1">
                      Webhook URL (Make / Zapier / n8n)
                    </label>
                    <input
                      type="url"
                      value={settings.whatsapp.webhookUrl}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          whatsapp: { ...settings.whatsapp, webhookUrl: e.target.value },
                        })
                      }
                      placeholder="https://hook.us1.make.com/..."
                      className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm"
                    />
                  </div>
                )}
              </div>

              {/* Save & Live Funnel Test Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-800/60 p-5 rounded-xl border border-slate-700">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="inline-flex items-center px-5 py-2.5 rounded-lg bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold text-sm transition shadow-md disabled:opacity-60"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {savingSettings ? "Saving..." : "Save Configuration"}
                  </button>
                  {saveFeedback && (
                    <span className="text-xs font-semibold text-emerald-400">{saveFeedback}</span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-400 mr-1">Test Funnel Live:</span>
                  {(["hot", "warm", "cold"] as LeadTemperature[]).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      disabled={testingFlow}
                      onClick={() => handleTestLeadFlow(tier)}
                      className="inline-flex items-center px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-700 border border-slate-600 text-xs font-semibold text-white transition disabled:opacity-50"
                    >
                      <Send className="w-3 h-3 mr-1.5 text-cyan-400" />
                      Test {tier.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {testResult && (
                <div className="bg-cyan-950/60 border border-cyan-500/40 rounded-xl p-5 space-y-2 text-xs">
                  <p className="font-bold text-cyan-300 uppercase tracking-wider">
                    🧪 Funnel &amp; Notification Test Result
                  </p>
                  <div className="flex flex-wrap gap-4 pt-1">
                    {testResult.emailPreviewUrl && (
                      <a
                        href={testResult.emailPreviewUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center px-3 py-1.5 rounded-lg bg-cyan-800/70 hover:bg-cyan-700 text-white font-semibold"
                      >
                        Inspect Admin Alert Email <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                      </a>
                    )}
                    {testResult.buyerEmailPreviewUrl && (
                      <a
                        href={testResult.buyerEmailPreviewUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center px-3 py-1.5 rounded-lg bg-emerald-700/80 hover:bg-emerald-600 text-white font-semibold"
                      >
                        Inspect Buyer Funnel Email <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                      </a>
                    )}
                  </div>
                  <p className="text-slate-300 pt-1">
                    <strong>WhatsApp Status:</strong> {testResult.whatsappStatus} — {testResult.whatsappDetail}
                  </p>
                </div>
              )}
            </form>
          )
        )}
      </div>
    </div>
  );
}
