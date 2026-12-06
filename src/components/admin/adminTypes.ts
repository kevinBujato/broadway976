export type AdminLang = "en" | "es";

export type AdminModuleId =
  | "dashboard"
  | "calendar"
  | "prospects"
  | "landing_builder"
  | "email_funnel"
  | "brevo_sms"
  | "whatsapp_cloud"
  | "resources";

export type LeadTemperature = "hot" | "warm" | "cold";
export type VisitStatus = "pending" | "confirmed" | "completed" | "cancelled";
export type WhatsAppProvider = "meta_cloud" | "callmebot" | "twilio" | "webhook";
export type MetaMessageType = "template" | "text";

export interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  mortgagePreApproval: string;
  temperature: LeadTemperature;
  preferredDate?: string;
  preferredTime?: string;
  scheduledDateIso?: string;
  visitStatus: VisitStatus;
  notes?: string;
  createdAt: string;
  status: "new" | "contacted" | "scheduled";
  source: string;
  emailPreviewUrl?: string;
  buyerEmailPreviewUrl?: string;
  whatsappStatus?: "sent" | "skipped" | "failed";
  whatsappDetail?: string;
  smsStatus?: "sent" | "skipped" | "failed";
  smsDetail?: string;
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
  sms: BrevoSmsSettings;
}

export interface EmailDeliveryStatus {
  configured: boolean;
  mode: "smtp" | "ethereal_test";
  smtpHost: string;
  smtpPort: number;
  fromAddress: string;
}

export interface SmsDeliveryStatus {
  apiKeyConfigured: boolean;
  enabled: boolean;
  ready: boolean;
  sender: string;
}

export interface MediaAsset {
  id: string;
  name: string;
  url: string;
  category: "property" | "gallery" | "documents" | "uploads";
  type: "image" | "pdf";
  sizeKb: number;
  deletable: boolean;
}
