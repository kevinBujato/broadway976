import { Lead } from "./leadStore";
import { renderFunnelText } from "./leadFunnel";
import { AdminSettings, BrevoSmsSettings, getAdminSettings } from "./settingsStore";

export interface SmsResult {
  status: "sent" | "skipped" | "failed";
  detail: string;
  messageId?: number | string;
  remainingCredits?: number;
  previewMessage: string;
}

export interface SmsDeliveryStatus {
  apiKeyConfigured: boolean;
  enabled: boolean;
  ready: boolean;
  sender: string;
}

/**
 * Normalizes a phone number into the digits-with-country-code format
 * expected by Brevo Transactional SMS API (e.g. "16175551234").
 */
export function normalizePhoneForBrevo(rawPhone: string, defaultCountryCode = "1"): string {
  const digits = (rawPhone || "").replace(/\D/g, "");
  if (digits.length < 7) return "";

  const ccDigits = (defaultCountryCode || "").replace(/\D/g, "");
  if (digits.length === 10 && ccDigits) {
    return `${ccDigits}${digits}`;
  }
  return digits;
}

/**
 * Brevo allows up to 11 alphanumeric characters or up to 15 numeric digits.
 */
export function sanitizeBrevoSender(rawSender: string): string {
  const trimmed = (rawSender || "").trim();
  if (!trimmed) return "";

  if (/^[\d+\-\s()]+$/.test(trimmed)) {
    return trimmed.replace(/\D/g, "").slice(0, 15);
  }
  return trimmed.replace(/[^a-zA-Z0-9]/g, "").slice(0, 11);
}

export function renderBuyerSmsContent(lead: Lead, template: string): string {
  const tourSlot = lead.preferredDate
    ? `${lead.preferredDate}${lead.preferredTime ? ` - ${lead.preferredTime}` : ""}`
    : "soon";

  return renderFunnelText(template, {
    fullName: (lead.fullName || "there").trim(),
    phone: (lead.phone || "").trim(),
    email: (lead.email || "").trim(),
    financing: (lead.mortgagePreApproval || "").trim(),
    tourSlot,
  }).trim();
}

export async function getSmsDeliveryStatus(settings?: AdminSettings): Promise<SmsDeliveryStatus> {
  const resolved = settings || (await getAdminSettings());
  const apiKeyConfigured = Boolean((process.env.BREVO_API_KEY || "").trim());
  const enabled = Boolean(resolved.sms?.enabled);
  const sender = sanitizeBrevoSender(resolved.sms?.sender || "");
  return {
    apiKeyConfigured,
    enabled,
    ready: apiKeyConfigured && enabled && Boolean(sender),
    sender,
  };
}

export async function dispatchBrevoSmsWithConfig(
  lead: Lead,
  smsConfig: BrevoSmsSettings,
  forceSend = false
): Promise<SmsResult> {
  const previewMessage = renderBuyerSmsContent(lead, smsConfig.messageTemplate);

  if (!forceSend && !smsConfig.enabled) {
    return {
      status: "skipped",
      detail: "Brevo SMS auto-confirmation is disabled in Admin Settings",
      previewMessage,
    };
  }

  const apiKey = (process.env.BREVO_API_KEY || "").trim();
  if (!apiKey) {
    return {
      status: "skipped",
      detail: "BREVO_API_KEY is not configured in environment variables",
      previewMessage,
    };
  }

  const recipient = normalizePhoneForBrevo(lead.phone, smsConfig.defaultCountryCode || "1");
  if (!recipient) {
    return {
      status: "failed",
      detail: "Prospect phone number is invalid or missing country/area digits",
      previewMessage,
    };
  }

  const sender = sanitizeBrevoSender(smsConfig.sender);
  if (!sender) {
    return {
      status: "failed",
      detail: "Brevo Sender ID / Toll-Free number is empty or invalid",
      previewMessage,
    };
  }

  if (!previewMessage) {
    return {
      status: "failed",
      detail: "SMS message template rendered empty content",
      previewMessage,
    };
  }

  const organisationPrefix = (smsConfig.organisationPrefix || "").trim();
  const tag = (smsConfig.tag || "").trim();

  const payload: Record<string, unknown> = {
    sender,
    recipient,
    content: previewMessage,
    type: "transactional",
    unicodeEnabled: Boolean(smsConfig.unicodeEnabled),
  };

  if (organisationPrefix) payload.organisationPrefix = organisationPrefix;
  if (tag) payload.tag = tag;

  try {
    const res = await fetch("https://api.brevo.com/v3/transactionalSMS/send", {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));

    if (res.ok) {
      const messageId = data?.messageId;
      const remainingCredits =
        typeof data?.remainingCredits === "number" ? data.remainingCredits : undefined;
      const creditsNote =
        remainingCredits !== undefined ? ` (Credits left: ${remainingCredits})` : "";
      return {
        status: "sent",
        detail: `Brevo SMS sent to +${recipient} (ID: ${messageId ?? "ok"})${creditsNote}`,
        messageId,
        remainingCredits,
        previewMessage,
      };
    }

    const errMsg =
      data?.message || data?.code || `HTTP ${res.status} ${res.statusText || ""}`.trim();
    return {
      status: "failed",
      detail: `Brevo HTTP ${res.status}: ${errMsg}`,
      previewMessage,
    };
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : "Brevo SMS request failed";
    return {
      status: "failed",
      detail: errMsg,
      previewMessage,
    };
  }
}

export async function sendBuyerSmsNotification(lead: Lead): Promise<SmsResult> {
  const settings = await getAdminSettings();
  return dispatchBrevoSmsWithConfig(lead, settings.sms, false);
}
