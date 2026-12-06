"use client";

import { useState } from "react";
import {
  Save,
  Send,
  ExternalLink,
  Eye,
  EyeOff,
  Check,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Mail,
  Smartphone,
} from "lucide-react";
import {
  AdminLang,
  AdminSettings,
  EmailDeliveryStatus,
  SmsDeliveryStatus,
  LeadTemperature,
  WhatsAppProvider,
} from "./adminTypes";

const TEMP_STYLES: Record<LeadTemperature, { esLabel: string; enLabel: string; cls: string }> = {
  hot: {
    esLabel: "Caliente (Hot)",
    enLabel: "Hot",
    cls: "bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3]",
  },
  warm: {
    esLabel: "Tibio (Warm)",
    enLabel: "Warm",
    cls: "bg-[#FEF6E6] text-[#B45309] border border-[#FDE68A]",
  },
  cold: {
    esLabel: "Frío (Cold)",
    enLabel: "Cold",
    cls: "bg-[#F0F9FF] text-[#0369A1] border border-[#BAE6FD]",
  },
};

export function EmailFunnelModule({
  lang = "es",
  settings,
  setSettings,
  emailStatus,
  onSave,
  saving,
  saveFeedback,
  onRefreshLeads,
}: {
  lang?: AdminLang;
  settings: AdminSettings;
  setSettings: (s: AdminSettings) => void;
  emailStatus?: EmailDeliveryStatus | null;
  onSave: (e: React.FormEvent) => void;
  saving: boolean;
  saveFeedback: string;
  onRefreshLeads: () => void;
}) {
  const es = lang === "es";
  const [activeTemplateTab, setActiveTemplateTab] = useState<LeadTemperature>("hot");
  const [testingFlow, setTestingFlow] = useState(false);
  const [testResult, setTestResult] = useState<{
    emailPreviewUrl?: string;
    buyerEmailPreviewUrl?: string;
  } | null>(null);

  const handleTestFunnel = async (tier: LeadTemperature) => {
    setTestingFlow(true);
    setTestResult(null);
    const map: Record<LeadTemperature, string> = {
      hot: "Yes - Pre-Approved",
      warm: "Working with Lender",
      cold: "Need Financing Assistance",
    };
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: `Test Buyer (${tier.toUpperCase()})`,
          email: settings.adminEmail || "test@example.com",
          phone: "6175550199",
          mortgagePreApproval: map[tier],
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
        });
        onRefreshLeads();
      }
    } finally {
      setTestingFlow(false);
    }
  };

  return (
    <form onSubmit={onSave} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2B1B12]">
            {es ? "Embudo de Correos" : "Email Funnel"}
          </h1>
          <p className="text-xs sm:text-sm text-[#6B5D54] mt-1">
            {es
              ? "Alerta automática al administrador y respuesta segmentada Hot, Warm o Cold."
              : "Admin alert notifications and Hot, Warm, or Cold buyer auto-responders."}
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#7D4028] hover:bg-[#66331F] text-white font-bold text-xs transition disabled:opacity-60 self-start sm:self-auto"
        >
          <Save className="w-4 h-4 mr-2" />
          {saving
            ? es
              ? "Guardando..."
              : "Saving..."
            : es
            ? "Guardar Configuración"
            : "Save Settings"}
        </button>
      </div>

      {saveFeedback && (
        <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-bold text-[#047857]">
          {saveFeedback}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[#EAE4DC] p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-[#3D312A] mb-1.5">
              {es ? "Correo de Notificación del Administrador" : "Admin Notification Email"}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#8C7B70] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={settings.adminEmail}
                onChange={(e) => setSettings({ ...settings, adminEmail: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-sm text-[#2B1B12]"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-2.5">
            <label className="flex items-center space-x-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.autoSendAdminEmail}
                onChange={(e) =>
                  setSettings({ ...settings, autoSendAdminEmail: e.target.checked })
                }
                className="w-4 h-4 accent-[#7D4028] rounded"
              />
              <span className="text-xs sm:text-sm text-[#3D312A] font-medium">
                {es
                  ? "Enviar alerta inmediata al Administrador por cada nuevo lead"
                  : "Send immediate alert email to Admin on every new lead"}
              </span>
            </label>

            <label className="flex items-center space-x-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.autoSendBuyerEmail}
                onChange={(e) =>
                  setSettings({ ...settings, autoSendBuyerEmail: e.target.checked })
                }
                className="w-4 h-4 accent-[#7D4028] rounded"
              />
              <span className="text-xs sm:text-sm text-[#3D312A] font-medium">
                {es
                  ? "Enviar correo automático al Comprador (Hot / Warm / Cold)"
                  : "Send automated buyer response email (Hot / Warm / Cold)"}
              </span>
            </label>
          </div>
        </div>

        {/* Domain Sender & Deliverability Settings */}
        <div className="pt-5 border-t border-[#F2EDE6] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#3D312A]">
                {es
                  ? "Identidad del Remitente y Entregabilidad (Anti-Spam)"
                  : "Sender Identity & Deliverability"}
              </h2>
              <p className="text-[11px] text-[#8C7B70] mt-0.5">
                {es
                  ? "Cuando compres tu dominio, actualiza el correo remitente aquí (o en .env.local como SMTP_FROM) y verifica SPF, DKIM y DMARC."
                  : "Once your domain is ready, set your sender email here (or via SMTP_FROM in .env.local) and verify SPF, DKIM, and DMARC."}
              </p>
            </div>
            {emailStatus && (
              <span
                className={`px-3 py-1 rounded-full text-[11px] font-bold shrink-0 border ${
                  emailStatus.configured
                    ? "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]"
                    : "bg-[#FEF6E6] text-[#B45309] border-[#FDE68A]"
                }`}
              >
                {emailStatus.configured
                  ? `SMTP: ${emailStatus.smtpHost}`
                  : es
                  ? "Modo Prueba (Ethereal)"
                  : "Test Mode (Ethereal)"}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#FAF7F2] p-4 rounded-xl border border-[#EAE4DC]">
            <div>
              <label className="block text-xs font-bold text-[#3D312A] mb-1">
                {es ? "Nombre del Remitente" : "Sender Display Name"}
              </label>
              <input
                type="text"
                value={settings.senderName || ""}
                onChange={(e) => setSettings({ ...settings, senderName: e.target.value })}
                placeholder="Joel Rubiera • Haverhill Premier Living"
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE4DC] text-xs text-[#2B1B12]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3D312A] mb-1">
                {es ? "Correo Remitente (Tu Dominio)" : "Sender Email (Domain)"}
              </label>
              <input
                type="email"
                value={settings.senderEmail || ""}
                onChange={(e) => setSettings({ ...settings, senderEmail: e.target.value })}
                placeholder="leads@tudominio.com"
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE4DC] text-xs text-[#2B1B12]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3D312A] mb-1">
                {es ? "Correo de Respuesta (Reply-To)" : "Reply-To Email"}
              </label>
              <input
                type="email"
                value={settings.replyToEmail || ""}
                onChange={(e) => setSettings({ ...settings, replyToEmail: e.target.value })}
                placeholder={settings.adminEmail || "joelrubiera@gmail.com"}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE4DC] text-xs text-[#2B1B12]"
              />
            </div>
          </div>

          {emailStatus && (
            <p className="text-[11px] text-[#6B5D54] font-mono bg-[#FAF7F2] px-3 py-2 rounded-lg border border-[#EAE4DC] truncate">
              From activo: {emailStatus.fromAddress}
            </p>
          )}
        </div>

        {/* Funnel Template Tabs */}
        <div className="pt-5 border-t border-[#F2EDE6]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap gap-2">
              {(["hot", "warm", "cold"] as LeadTemperature[]).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setActiveTemplateTab(tier)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition border ${
                    activeTemplateTab === tier
                      ? TEMP_STYLES[tier].cls
                      : "bg-[#FAF7F2] text-[#6B5D54] border-[#EAE4DC] hover:text-[#2B1B12]"
                  }`}
                >
                  {es ? TEMP_STYLES[tier].esLabel : TEMP_STYLES[tier].enLabel}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-[#8C7B70]">
              Variables:{" "}
              <code className="px-1 py-0.5 rounded bg-[#FAF7F2] text-[#7D4028]">{"{{fullName}}"}</code>{" "}
              <code className="px-1 py-0.5 rounded bg-[#FAF7F2] text-[#7D4028]">{"{{financing}}"}</code>{" "}
              <code className="px-1 py-0.5 rounded bg-[#FAF7F2] text-[#7D4028]">{"{{tourSlot}}"}</code>{" "}
              <code className="px-1 py-0.5 rounded bg-[#FAF7F2] text-[#7D4028]">{"{{phone}}"}</code>
            </span>
          </div>

          <div className="space-y-4 bg-[#FAF7F2] p-5 rounded-xl border border-[#EAE4DC]">
            <div>
              <label className="block text-xs font-bold text-[#3D312A] mb-1">
                {es
                  ? `Asunto del Correo (${activeTemplateTab.toUpperCase()})`
                  : `Email Subject (${activeTemplateTab.toUpperCase()})`}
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
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#EAE4DC] text-sm text-[#2B1B12]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3D312A] mb-1">
                {es
                  ? `Cuerpo del Mensaje (${activeTemplateTab.toUpperCase()})`
                  : `Message Body (${activeTemplateTab.toUpperCase()})`}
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EAE4DC] text-sm text-[#2B1B12] leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* Live Funnel Test Row */}
        <div className="pt-4 border-t border-[#F2EDE6] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#6B5D54] mr-1">
              {es ? "Probar Embudo:" : "Test Funnel:"}
            </span>
            {(["hot", "warm", "cold"] as LeadTemperature[]).map((tier) => (
              <button
                key={tier}
                type="button"
                disabled={testingFlow}
                onClick={() => handleTestFunnel(tier)}
                className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#F1EAE0] border border-[#EAE4DC] text-xs font-bold text-[#2B1B12] transition disabled:opacity-50"
              >
                <Send className="w-3 h-3 mr-1.5 text-[#7D4028]" />
                {es ? `Probar ${tier.toUpperCase()}` : `Test ${tier.toUpperCase()}`}
              </button>
            ))}
          </div>

          {testResult && (
            <div className="flex flex-wrap gap-2 text-xs">
              {testResult.emailPreviewUrl && (
                <a
                  href={testResult.emailPreviewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#F0F9FF] text-[#0369A1] border border-[#BAE6FD] font-semibold"
                >
                  {es ? "Ver Mail Admin" : "View Admin Email"}{" "}
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              )}
              {testResult.buyerEmailPreviewUrl && (
                <a
                  href={testResult.buyerEmailPreviewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] font-semibold"
                >
                  {es ? "Ver Mail Comprador" : "View Buyer Email"}{" "}
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </form>
  );
}

export function BrevoSmsModule({
  lang = "es",
  settings,
  setSettings,
  smsStatus,
  onSave,
  saving,
  saveFeedback,
}: {
  lang?: AdminLang;
  settings: AdminSettings;
  setSettings: (s: AdminSettings) => void;
  smsStatus?: SmsDeliveryStatus | null;
  onSave: (e: React.FormEvent) => void;
  saving: boolean;
  saveFeedback: string;
}) {
  const es = lang === "es";
  const [testPhone, setTestPhone] = useState("");
  const [testingSms, setTestingSms] = useState(false);
  const [smsTestResult, setSmsTestResult] = useState<{
    status: string;
    detail: string;
    previewMessage?: string;
  } | null>(null);

  const sms = settings.sms;
  const templateText = sms.messageTemplate || "";
  const segmentLimit = sms.unicodeEnabled ? 70 : 160;
  const fullPreviewLength =
    (sms.organisationPrefix ? sms.organisationPrefix.trim().length + 1 : 0) + templateText.length;
  const segments = Math.max(1, Math.ceil(fullPreviewLength / segmentLimit));
  const hasStopKeyword = /\bstop\b/i.test(templateText);

  const liveRenderedPreview = templateText
    .replace(/\{\{\s*fullName\s*\}\}/gi, "Kevin")
    .replace(/\{\{\s*tourSlot\s*\}\}/gi, "Sun, Dec 6 - Morning")
    .replace(/\{\{\s*phone\s*\}\}/gi, "(617) 555-0199")
    .replace(/\{\{\s*financing\s*\}\}/gi, "Pre-Approved");

  const handleTestSms = async () => {
    setTestingSms(true);
    setSmsTestResult(null);
    try {
      const res = await fetch("/api/sms/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ testPhone: testPhone.trim(), sms }),
      });
      if (res.status === 401) {
        window.location.replace("/admin/login");
        return;
      }
      const data = await res.json();
      setSmsTestResult({
        status: data.status || (data.success ? "sent" : "failed"),
        detail: data.detail || "No response detail",
        previewMessage: data.previewMessage,
      });
    } catch {
      setSmsTestResult({
        status: "failed",
        detail: "Network error calling /api/sms/test",
      });
    } finally {
      setTestingSms(false);
    }
  };

  return (
    <form onSubmit={onSave} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2B1B12]">
            {es ? "SMS Transaccional (Brevo)" : "Transactional SMS (Brevo)"}
          </h1>
          <p className="text-xs sm:text-sm text-[#6B5D54] mt-1">
            {es
              ? "Confirmación automática por SMS al prospecto cuando envía su solicitud de visita."
              : "Automatic SMS confirmation sent to the prospect right after submitting a tour request."}
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#7D4028] hover:bg-[#66331F] text-white font-bold text-xs transition disabled:opacity-60 self-start sm:self-auto"
        >
          <Save className="w-4 h-4 mr-1.5" />
          {saving
            ? es
              ? "Guardando..."
              : "Saving..."
            : es
            ? "Guardar Configuración"
            : "Save Settings"}
        </button>
      </div>

      {saveFeedback && (
        <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-semibold flex items-center">
          <Check className="w-4 h-4 mr-2" />
          {saveFeedback}
        </div>
      )}

      {/* Status & Readiness Card */}
      <div className="bg-white rounded-2xl border border-[#EAE4DC] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F2ECE4]">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={sms.enabled}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  sms: { ...sms, enabled: e.target.checked },
                })
              }
              className="w-4 h-4 accent-[#7D4028] rounded"
            />
            <div>
              <span className="block text-sm font-bold text-[#2B1B12]">
                {es
                  ? "Enviar SMS automático de confirmación al prospecto"
                  : "Send automatic SMS confirmation to prospect"}
              </span>
              <span className="block text-xs text-[#8C7B70]">
                {es
                  ? "Solo se dispara si BREVO_API_KEY está configurada y el interruptor está activo."
                  : "Dispatches only when BREVO_API_KEY is configured and this toggle is enabled."}
              </span>
            </div>
          </label>

          {smsStatus?.ready ? (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
              {es ? "Brevo SMS Activo" : "Brevo SMS Active"}
            </span>
          ) : smsStatus?.apiKeyConfigured ? (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#FEF6E6] text-[#B45309] border border-[#FDE68A]">
              {es ? "BREVO_API_KEY Lista (Pausado)" : "BREVO_API_KEY Ready (Paused)"}
            </span>
          ) : (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3]">
              <AlertCircle className="w-3.5 h-3.5 mr-1.5" />
              {es ? "Falta BREVO_API_KEY en Vercel" : "Missing BREVO_API_KEY in Vercel"}
            </span>
          )}
        </div>

        {/* Sender & US Carrier Compliance Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#3D312A] mb-1">
              {es ? "Sender ID / Toll-Free (Brevo)" : "Sender ID / Toll-Free (Brevo)"}
            </label>
            <input
              type="text"
              value={sms.sender}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  sms: { ...sms, sender: e.target.value },
                })
              }
              placeholder="HaverhillPL"
              maxLength={15}
              className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-sm text-[#2B1B12]"
            />
            <p className="text-[11px] text-[#8C7B70] mt-1">
              {es
                ? "Máx. 11 letras/números o 15 dígitos (para EE. UU. usa tu número Toll-Free aprobado)."
                : "Max 11 alphanumeric chars or 15 digits (use your approved US Toll-Free number)."}
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3D312A] mb-1">
              {es ? "Prefijo de Marca (EE. UU.)" : "Organization Prefix (US)"}
            </label>
            <input
              type="text"
              value={sms.organisationPrefix}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  sms: { ...sms, organisationPrefix: e.target.value },
                })
              }
              placeholder="Haverhill Premier Living"
              className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-sm text-[#2B1B12]"
            />
            <p className="text-[11px] text-[#8C7B70] mt-1">
              {es
                ? "Brevo lo antepone para cumplir requisitos de operadores en EE. UU."
                : "Prepended by Brevo for US carrier identification compliance."}
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3D312A] mb-1">
              {es ? "Código País por Defecto" : "Default Country Code"}
            </label>
            <input
              type="text"
              value={sms.defaultCountryCode}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  sms: { ...sms, defaultCountryCode: e.target.value },
                })
              }
              placeholder="1"
              maxLength={4}
              className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-sm text-[#2B1B12]"
            />
            <p className="text-[11px] text-[#8C7B70] mt-1">
              {es
                ? "Usa 1 para números de EE. UU. de 10 dígitos."
                : "Use 1 to auto-prefix 10-digit US numbers."}
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3D312A] mb-1">
              {es ? "Etiqueta (Tag Brevo)" : "Brevo Tag"}
            </label>
            <input
              type="text"
              value={sms.tag}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  sms: { ...sms, tag: e.target.value },
                })
              }
              placeholder="lead-tour-confirmation"
              className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-sm text-[#2B1B12]"
            />
            <label className="inline-flex items-center gap-2 mt-2 cursor-pointer text-xs text-[#6B5D54]">
              <input
                type="checkbox"
                checked={sms.unicodeEnabled}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    sms: { ...sms, unicodeEnabled: e.target.checked },
                  })
                }
                className="w-3.5 h-3.5 accent-[#7D4028] rounded"
              />
              <span>{es ? "Permitir tildes/Unicode (70 chars/seg)" : "Enable Unicode/accents (70 chars/seg)"}</span>
            </label>
          </div>
        </div>

        {/* Message Template + Live Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
          <div className="lg:col-span-7 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold text-[#3D312A]">
                {es ? "Mensaje SMS para el Prospecto" : "Prospect Confirmation SMS Template"}
              </label>
              <span className="text-[11px] font-mono text-[#8C7B70]">
                {fullPreviewLength} chars • {segments}{" "}
                {segments === 1 ? (es ? "segmento" : "segment") : es ? "segmentos" : "segments"}
              </span>
            </div>

            <textarea
              rows={4}
              value={sms.messageTemplate}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  sms: { ...sms, messageTemplate: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-sm text-[#2B1B12] leading-relaxed"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#8C7B70]">
              <span>
                Variables:{" "}
                <code className="text-[#7D4028]">
                  {"{{fullName}} {{tourSlot}} {{phone}} {{financing}}"}
                </code>
              </span>
              {hasStopKeyword && (
                <span className="text-[#B45309] font-semibold">
                  {es
                    ? "Aviso: incluir 'STOP' hace que Brevo lo trate como SMS de marketing en lugar de transaccional."
                    : "Notice: including 'STOP' causes Brevo to reclassify transactional SMS as marketing."}
                </span>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FAF7F2] rounded-2xl border border-[#EAE4DC] p-4 flex flex-col justify-between">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8C7B70] mb-2">
                {es ? "Vista Previa en Celular" : "Mobile SMS Preview"}
              </span>
              <div className="bg-white rounded-2xl rounded-tl-sm border border-[#EAE4DC] p-3.5 shadow-2xs text-xs text-[#2B1B12] leading-relaxed">
                {sms.organisationPrefix && (
                  <span className="font-bold text-[#7D4028] mr-1">
                    {sms.organisationPrefix}:
                  </span>
                )}
                <span>{liveRenderedPreview}</span>
              </div>
            </div>
            <p className="text-[11px] text-[#8C7B70] mt-3">
              {es
                ? "Endpoint: POST https://api.brevo.com/v3/transactionalSMS/send"
                : "Endpoint: POST https://api.brevo.com/v3/transactionalSMS/send"}
            </p>
          </div>
        </div>
      </div>

      {/* Test SMS Box */}
      <div className="bg-white rounded-2xl border border-[#EAE4DC] p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="text-base font-serif font-bold text-[#2B1B12] flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-[#7D4028]" />
            {es ? "Probar envío de SMS (Brevo)" : "Test Brevo SMS Delivery"}
          </h2>
          <p className="text-xs text-[#6B5D54] mt-1">
            {es
              ? "Cuando cargues créditos SMS, registres tu Sender ID / Toll-Free y agregues BREVO_API_KEY en Vercel, envía un SMS de prueba aquí."
              : "Once you add SMS credits, register your Sender ID / Toll-Free number, and set BREVO_API_KEY in Vercel, test delivery here."}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="tel"
            value={testPhone}
            onChange={(e) => setTestPhone(e.target.value)}
            placeholder={es ? "Número destino (ej. +16175550199 o +573222249046)" : "Target phone (e.g. +16175550199)"}
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-sm text-[#2B1B12]"
          />
          <button
            type="button"
            disabled={testingSms || !testPhone.trim()}
            onClick={handleTestSms}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#2B1B12] hover:bg-[#3D312A] text-white font-bold text-xs transition disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5 mr-1.5" />
            {testingSms
              ? es
                ? "Enviando..."
                : "Sending..."
              : es
              ? "Enviar SMS de Prueba"
              : "Send Test SMS"}
          </button>
        </div>

        {smsTestResult && (
          <div
            className={`p-3.5 rounded-xl border text-xs space-y-1 ${
              smsTestResult.status === "sent"
                ? "bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]"
                : smsTestResult.status === "skipped"
                ? "bg-[#FEF6E6] border-[#FDE68A] text-[#B45309]"
                : "bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C]"
            }`}
          >
            <div className="font-bold uppercase tracking-wider text-[10px]">
              Status: {smsTestResult.status}
            </div>
            <p className="font-medium">{smsTestResult.detail}</p>
          </div>
        )}
      </div>
    </form>
  );
}

export function WhatsAppCloudModule({
  lang = "es",
  settings,
  setSettings,
  onSave,
  saving,
  saveFeedback,
}: {
  lang?: AdminLang;
  settings: AdminSettings;
  setSettings: (s: AdminSettings) => void;
  onSave: (e: React.FormEvent) => void;
  saving: boolean;
  saveFeedback: string;
}) {
  const es = lang === "es";
  const [showMetaToken, setShowMetaToken] = useState(false);
  const [testingWhatsApp, setTestingWhatsApp] = useState(false);
  const [waTestResult, setWaTestResult] = useState<{
    status: string;
    detail: string;
  } | null>(null);

  const handleTestWhatsApp = async () => {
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
      });
    } catch {
      setWaTestResult({
        status: "failed",
        detail: "Network error calling /api/whatsapp/test",
      });
    } finally {
      setTestingWhatsApp(false);
    }
  };

  return (
    <form onSubmit={onSave} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2B1B12]">
            Meta WhatsApp Cloud
          </h1>
          <p className="text-xs sm:text-sm text-[#6B5D54] mt-1">
            {es
              ? "Notificaciones por WhatsApp mediante Meta Cloud API, CallMeBot, Twilio o Webhook."
              : "WhatsApp notifications via Meta Cloud API, CallMeBot, Twilio, or Webhook."}
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#7D4028] hover:bg-[#66331F] text-white font-bold text-xs transition disabled:opacity-60 self-start sm:self-auto"
        >
          <Save className="w-4 h-4 mr-2" />
          {saving
            ? es
              ? "Guardando..."
              : "Saving..."
            : es
            ? "Guardar Configuración"
            : "Save Settings"}
        </button>
      </div>

      {saveFeedback && (
        <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-bold text-[#047857]">
          {saveFeedback}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[#EAE4DC] p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F2EDE6] pb-4">
          <div className="flex items-center space-x-2">
            <MessageCircle className="w-5 h-5 text-[#047857]" />
            <span className="font-serif font-bold text-lg text-[#2B1B12]">
              {es ? "Conexión de Proveedor WhatsApp" : "WhatsApp Provider Setup"}
            </span>
          </div>

          <label className="inline-flex items-center space-x-2.5 cursor-pointer bg-[#FAF7F2] px-3.5 py-2 rounded-xl border border-[#EAE4DC]">
            <input
              type="checkbox"
              checked={settings.whatsapp.enabled}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  whatsapp: { ...settings.whatsapp, enabled: e.target.checked },
                })
              }
              className="w-4 h-4 accent-[#047857] rounded"
            />
            <span className="text-xs font-bold text-[#2B1B12]">
              {es ? "Activar Envío Automático" : "Enable Auto-Send"}
            </span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#3D312A] mb-1">
              {es ? "Proveedor" : "Provider"}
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
              className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-sm text-[#2B1B12]"
            >
              <option value="meta_cloud">
                {es ? "Meta WhatsApp Cloud API (Oficial)" : "Meta WhatsApp Cloud API (Official)"}
              </option>
              <option value="callmebot">CallMeBot</option>
              <option value="twilio">Twilio WhatsApp API</option>
              <option value="webhook">
                {es ? "Webhook Personalizado (Make / Zapier / n8n)" : "Custom Webhook (Make / Zapier / n8n)"}
              </option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3D312A] mb-1">
              {es
                ? "Teléfono Destino (código de país + número, ej. 16173889697)"
                : "Target Phone Number (country code + number, e.g. 16173889697)"}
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
              className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-sm text-[#2B1B12]"
            />
          </div>
        </div>

        {settings.whatsapp.provider === "meta_cloud" && (
          <div className="bg-[#FAF7F2] p-5 rounded-xl border border-[#EAE4DC] space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EAE4DC] pb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#047857]">
                  Meta Graph API Configuration
                </span>
                <p className="text-[11px] text-[#6B5D54] mt-0.5">
                  Endpoint:{" "}
                  <code>
                    https://graph.facebook.com/{settings.whatsapp.metaApiVersion || "v21.0"}/&lt;Phone-Number-ID&gt;/messages
                  </code>
                </p>
              </div>
              <button
                type="button"
                disabled={testingWhatsApp}
                onClick={handleTestWhatsApp}
                className="inline-flex items-center px-3.5 py-2 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white font-bold text-xs transition disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5 mr-1.5" />
                {testingWhatsApp
                  ? es
                    ? "Enviando..."
                    : "Sending..."
                  : es
                  ? "Enviar Prueba WhatsApp"
                  : "Send Test WhatsApp"}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#3D312A] mb-1">
                  Phone Number ID *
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
                  placeholder="429105829104215"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE4DC] text-sm font-mono text-[#2B1B12]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3D312A] mb-1">
                  WABA ID (Opcional)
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
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE4DC] text-sm font-mono text-[#2B1B12]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3D312A] mb-1">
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
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE4DC] text-sm font-mono text-[#2B1B12]"
                >
                  <option value="v21.0">v21.0</option>
                  <option value="v20.0">v20.0</option>
                  <option value="v19.0">v19.0</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#3D312A] mb-1">
                Permanent / System User Access Token *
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
                  className="w-full px-3 py-2 pr-10 rounded-xl bg-white border border-[#EAE4DC] text-sm font-mono text-[#2B1B12]"
                />
                <button
                  type="button"
                  onClick={() => setShowMetaToken(!showMetaToken)}
                  className="absolute right-3 text-[#8C7B70] hover:text-[#2B1B12]"
                >
                  {showMetaToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-[#EAE4DC] space-y-3">
              <span className="block text-xs font-bold text-[#3D312A]">
                {es ? "Formato de Envío" : "Message Format"}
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
                  className={`p-3 rounded-xl border text-left transition ${
                    settings.whatsapp.metaMessageType === "template"
                      ? "bg-[#ECFDF5] border-[#10B981] text-[#065F46]"
                      : "bg-white border-[#EAE4DC] text-[#5C4E45]"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>
                      {es ? "Plantilla Aprobada (24/7)" : "Approved Template (24/7)"}
                    </span>
                    {settings.whatsapp.metaMessageType === "template" && (
                      <Check className="w-4 h-4 text-[#047857]" />
                    )}
                  </div>
                  <p className="text-[11px] opacity-80 mt-1">
                    {es
                      ? "Permite iniciar alertas aunque no haya chat abierto en las últimas 24 h."
                      : "Sends outbound alerts anytime without an active 24h window."}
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
                  className={`p-3 rounded-xl border text-left transition ${
                    settings.whatsapp.metaMessageType === "text"
                      ? "bg-[#ECFDF5] border-[#10B981] text-[#065F46]"
                      : "bg-white border-[#EAE4DC] text-[#5C4E45]"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>{es ? "Texto Libre (Ventana 24h)" : "Free Text (24h Window)"}</span>
                    {settings.whatsapp.metaMessageType === "text" && (
                      <Check className="w-4 h-4 text-[#047857]" />
                    )}
                  </div>
                  <p className="text-[11px] opacity-80 mt-1">
                    {es
                      ? "Envía el mensaje completo dentro de una conversación activa."
                      : "Sends full message text inside an active customer window."}
                  </p>
                </button>
              </div>

              {settings.whatsapp.metaMessageType === "template" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-[#6B5D54] mb-1">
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
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE4DC] text-sm font-mono text-[#2B1B12]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#6B5D54] mb-1">
                      Language Code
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
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE4DC] text-sm font-mono text-[#2B1B12]"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="flex items-start space-x-2 cursor-pointer">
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
                        className="w-4 h-4 mt-0.5 accent-[#047857] rounded"
                      />
                      <span className="text-xs text-[#3D312A]">
                        Inyectar 5 variables del lead (<code>{"{{1}}"}</code> Temp, <code>{"{{2}}"}</code> Nombre,{" "}
                        <code>{"{{3}}"}</code> Teléfono, <code>{"{{4}}"}</code> Financiamiento,{" "}
                        <code>{"{{5}}"}</code> Visita). Dejar desmarcado para probar con{" "}
                        <code>hello_world</code>.
                      </span>
                    </label>
                  </div>
                </div>
              )}
            </div>

            {waTestResult && (
              <div
                className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                  waTestResult.status === "sent"
                    ? "bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]"
                    : "bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C]"
                }`}
              >
                <div className="flex items-center font-bold">
                  {waTestResult.status === "sent" ? (
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 mr-1.5" />
                  )}
                  Estado de prueba: {waTestResult.status.toUpperCase()}
                </div>
                <p className="font-mono text-[11px] break-all">{waTestResult.detail}</p>
              </div>
            )}
          </div>
        )}

        {settings.whatsapp.provider === "callmebot" && (
          <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#EAE4DC] space-y-3">
            <p className="text-xs text-[#3D312A]">
              Agrega el bot de CallMeBot y envía <code>I allow callmebot to send me messages</code> para obtener tu API Key:
            </p>
            <input
              type="text"
              value={settings.whatsapp.apiKey}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  whatsapp: { ...settings.whatsapp, apiKey: e.target.value },
                })
              }
              placeholder="CallMeBot API Key"
              className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE4DC] text-sm text-[#2B1B12]"
            />
          </div>
        )}

        {settings.whatsapp.provider === "twilio" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#FAF7F2] p-4 rounded-xl border border-[#EAE4DC]">
            <input
              type="text"
              value={settings.whatsapp.accountSid}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  whatsapp: { ...settings.whatsapp, accountSid: e.target.value },
                })
              }
              placeholder="Twilio Account SID"
              className="px-3 py-2 rounded-xl bg-white border border-[#EAE4DC] text-sm text-[#2B1B12]"
            />
            <input
              type="password"
              value={settings.whatsapp.authToken}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  whatsapp: { ...settings.whatsapp, authToken: e.target.value },
                })
              }
              placeholder="Twilio Auth Token"
              className="px-3 py-2 rounded-xl bg-white border border-[#EAE4DC] text-sm text-[#2B1B12]"
            />
            <input
              type="text"
              value={settings.whatsapp.fromNumber}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  whatsapp: { ...settings.whatsapp, fromNumber: e.target.value },
                })
              }
              placeholder="Twilio From (e.g. 14155238886)"
              className="px-3 py-2 rounded-xl bg-white border border-[#EAE4DC] text-sm text-[#2B1B12]"
            />
          </div>
        )}

        {settings.whatsapp.provider === "webhook" && (
          <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#EAE4DC]">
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
              className="w-full px-3 py-2 rounded-xl bg-white border border-[#EAE4DC] text-sm text-[#2B1B12]"
            />
          </div>
        )}
      </div>
    </form>
  );
}
