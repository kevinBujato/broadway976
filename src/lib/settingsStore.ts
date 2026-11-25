import fs from "fs";
import path from "path";
import { DEFAULT_FUNNEL_TEMPLATES, FunnelTemplates } from "./leadFunnel";

export type WhatsAppProvider = "meta_cloud" | "callmebot" | "twilio" | "webhook";
export type MetaMessageType = "template" | "text";

export interface WhatsAppSettings {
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
}

export interface AdminSettings {
  adminEmail: string;
  senderName: string;
  senderEmail: string;
  replyToEmail: string;
  autoSendAdminEmail: boolean;
  autoSendBuyerEmail: boolean;
  funnelTemplates: FunnelTemplates;
  whatsapp: WhatsAppSettings;
}

const DATA_DIR = path.join(process.cwd(), "data");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");

export const DEFAULT_ADMIN_SETTINGS: AdminSettings = {
  adminEmail: process.env.AGENT_NOTIFICATION_EMAIL || "joelrubiera@gmail.com",
  senderName: "Joel Rubiera • Haverhill Premier Living",
  senderEmail: "",
  replyToEmail: "",
  autoSendAdminEmail: true,
  autoSendBuyerEmail: true,
  funnelTemplates: DEFAULT_FUNNEL_TEMPLATES,
  whatsapp: {
    enabled: false,
    provider: "meta_cloud",
    recipientPhone: "16173889697",
    apiKey: "",
    accountSid: "",
    authToken: "",
    fromNumber: "",
    metaPhoneNumberId: process.env.META_WA_PHONE_NUMBER_ID || "",
    metaWabaId: process.env.META_WA_WABA_ID || "",
    metaAccessToken: process.env.META_WA_ACCESS_TOKEN || "",
    metaApiVersion: "v21.0",
    metaMessageType: "template",
    metaTemplateName: "hello_world",
    metaTemplateLanguage: "en_US",
    metaIncludeTemplateParams: false,
    webhookUrl: "",
  },
};

function ensureSettingsFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(SETTINGS_FILE)) {
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(DEFAULT_ADMIN_SETTINGS, null, 2), "utf-8");
  }
}

export function getAdminSettings(): AdminSettings {
  ensureSettingsFile();
  try {
    const raw = fs.readFileSync(SETTINGS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_ADMIN_SETTINGS,
      ...parsed,
      funnelTemplates: {
        hot: { ...DEFAULT_FUNNEL_TEMPLATES.hot, ...(parsed?.funnelTemplates?.hot || {}) },
        warm: { ...DEFAULT_FUNNEL_TEMPLATES.warm, ...(parsed?.funnelTemplates?.warm || {}) },
        cold: { ...DEFAULT_FUNNEL_TEMPLATES.cold, ...(parsed?.funnelTemplates?.cold || {}) },
      },
      whatsapp: {
        ...DEFAULT_ADMIN_SETTINGS.whatsapp,
        ...(parsed?.whatsapp || {}),
      },
    };
  } catch {
    return DEFAULT_ADMIN_SETTINGS;
  }
}

export function saveAdminSettings(nextSettings: AdminSettings): AdminSettings {
  ensureSettingsFile();
  const merged: AdminSettings = {
    ...DEFAULT_ADMIN_SETTINGS,
    ...nextSettings,
    funnelTemplates: {
      hot: { ...DEFAULT_FUNNEL_TEMPLATES.hot, ...(nextSettings.funnelTemplates?.hot || {}) },
      warm: { ...DEFAULT_FUNNEL_TEMPLATES.warm, ...(nextSettings.funnelTemplates?.warm || {}) },
      cold: { ...DEFAULT_FUNNEL_TEMPLATES.cold, ...(nextSettings.funnelTemplates?.cold || {}) },
    },
    whatsapp: {
      ...DEFAULT_ADMIN_SETTINGS.whatsapp,
      ...(nextSettings.whatsapp || {}),
    },
  };
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(merged, null, 2), "utf-8");
  return merged;
}
