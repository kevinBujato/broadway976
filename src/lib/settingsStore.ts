import fs from "fs";
import path from "path";
import { DEFAULT_FUNNEL_TEMPLATES, FunnelTemplates } from "./leadFunnel";
import { getSupabaseAdmin } from "./supabaseServer";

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

export interface BrevoSmsSettings {
  enabled: boolean;
  sender: string;
  organisationPrefix: string;
  tag: string;
  defaultCountryCode: string;
  unicodeEnabled: boolean;
  messageTemplate: string;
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
  sms: BrevoSmsSettings;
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
  sms: {
    enabled: false,
    sender: "HaverhillPL",
    organisationPrefix: "Haverhill Premier Living",
    tag: "lead-tour-confirmation",
    defaultCountryCode: "1",
    unicodeEnabled: false,
    messageTemplate:
      "Hi {{fullName}}, we received your tour request for 976 Broadway, Haverhill MA ({{tourSlot}}). Joel Rubiera will contact you shortly. Questions? (617) 388-9697.",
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

function mergeAdminSettings(parsed: Partial<AdminSettings> | null | undefined): AdminSettings {
  return {
    ...DEFAULT_ADMIN_SETTINGS,
    ...(parsed || {}),
    funnelTemplates: {
      hot: { ...DEFAULT_FUNNEL_TEMPLATES.hot, ...(parsed?.funnelTemplates?.hot || {}) },
      warm: { ...DEFAULT_FUNNEL_TEMPLATES.warm, ...(parsed?.funnelTemplates?.warm || {}) },
      cold: { ...DEFAULT_FUNNEL_TEMPLATES.cold, ...(parsed?.funnelTemplates?.cold || {}) },
    },
    whatsapp: {
      ...DEFAULT_ADMIN_SETTINGS.whatsapp,
      ...(parsed?.whatsapp || {}),
    },
    sms: {
      ...DEFAULT_ADMIN_SETTINGS.sms,
      ...(parsed?.sms || {}),
    },
  };
}

function readLocalSettings(): AdminSettings {
  try {
    if (!fs.existsSync(SETTINGS_FILE)) return DEFAULT_ADMIN_SETTINGS;
    const raw = fs.readFileSync(SETTINGS_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<AdminSettings>;
    return mergeAdminSettings(parsed);
  } catch {
    return DEFAULT_ADMIN_SETTINGS;
  }
}

export async function getAdminSettings(): Promise<AdminSettings> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("app_settings")
      .select("settings")
      .eq("id", "default")
      .maybeSingle();

    if (error) {
      throw new Error(`Supabase getAdminSettings failed: ${error.message}`);
    }
    if (data?.settings) {
      return mergeAdminSettings(data.settings as Partial<AdminSettings>);
    }
    return readLocalSettings();
  }

  ensureSettingsFile();
  return readLocalSettings();
}

export async function saveAdminSettings(nextSettings: AdminSettings): Promise<AdminSettings> {
  const merged = mergeAdminSettings(nextSettings);

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("app_settings")
      .upsert(
        {
          id: "default",
          settings: merged,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "id" }
      )
      .select("settings")
      .single();

    if (error) {
      throw new Error(`Supabase saveAdminSettings failed: ${error.message}`);
    }
    return mergeAdminSettings(data?.settings as Partial<AdminSettings>);
  }

  ensureSettingsFile();
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(merged, null, 2), "utf-8");
  return merged;
}
