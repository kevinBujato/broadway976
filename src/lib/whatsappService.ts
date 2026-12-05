import { Lead } from "./leadStore";
import { getAdminSettings, WhatsAppSettings } from "./settingsStore";

export interface WhatsAppResult {
  status: "sent" | "skipped" | "failed";
  detail: string;
  previewMessage: string;
  rawResponse?: unknown;
}

const TEMP_BADGE = {
  hot: "🔥 HOT LEAD (Caliente)",
  warm: "🌤️ WARM LEAD (Tibio)",
  cold: "❄️ COLD LEAD (Frío)",
};

export function formatWhatsAppAlert(lead: Lead): string {
  const dateFormatted = lead.preferredDate
    ? `${lead.preferredDate} (${lead.preferredTime || "Flexible"})`
    : "Immediate Callback / Virtual Tour";

  return [
    `*${TEMP_BADGE[lead.temperature]}*`,
    `🏡 *976 Broadway, Haverhill MA*`,
    ``,
    `👤 *Name:* ${lead.fullName}`,
    `📱 *Phone:* ${lead.phone}`,
    `📧 *Email:* ${lead.email}`,
    `💰 *Financing:* ${lead.mortgagePreApproval}`,
    `📅 *Tour Slot:* ${dateFormatted}`,
    `🔗 *Source:* ${lead.source}`,
  ].join("\n");
}

export async function dispatchWhatsAppWithConfig(
  lead: Lead,
  wa: WhatsAppSettings,
  ignoreEnabledFlag = false
): Promise<WhatsAppResult> {
  const message = formatWhatsAppAlert(lead);

  if (!ignoreEnabledFlag && !wa.enabled) {
    return {
      status: "skipped",
      detail: "WhatsApp auto-notification is disabled in Admin Settings",
      previewMessage: message,
    };
  }

  try {
    if (wa.provider === "meta_cloud") {
      const phoneId = (wa.metaPhoneNumberId || process.env.META_WA_PHONE_NUMBER_ID || "").trim();
      const token = (wa.metaAccessToken || process.env.META_WA_ACCESS_TOKEN || "").trim();
      const version = (wa.metaApiVersion || "v21.0").trim();
      const to = wa.recipientPhone.replace(/\D/g, "");

      if (!phoneId || !token || !to) {
        return {
          status: "skipped",
          detail: "Meta WhatsApp Cloud API Phone Number ID, Access Token, or Recipient Number is missing",
          previewMessage: message,
        };
      }

      const dateFormatted = lead.preferredDate
        ? `${lead.preferredDate} (${lead.preferredTime || "Flexible"})`
        : "Immediate Callback";

      const payload =
        wa.metaMessageType === "template"
          ? {
              messaging_product: "whatsapp",
              to,
              type: "template",
              template: {
                name: (wa.metaTemplateName || "hello_world").trim(),
                language: { code: (wa.metaTemplateLanguage || "en_US").trim() },
                ...(wa.metaIncludeTemplateParams
                  ? {
                      components: [
                        {
                          type: "body",
                          parameters: [
                            { type: "text", text: TEMP_BADGE[lead.temperature] },
                            { type: "text", text: lead.fullName },
                            { type: "text", text: lead.phone },
                            { type: "text", text: lead.mortgagePreApproval },
                            { type: "text", text: dateFormatted },
                          ],
                        },
                      ],
                    }
                  : {}),
              },
            }
          : {
              messaging_product: "whatsapp",
              recipient_type: "individual",
              to,
              type: "text",
              text: {
                preview_url: false,
                body: message,
              },
            };

      const res = await fetch(`https://graph.facebook.com/${version}/${phoneId}/messages`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const metaErr = data?.error?.message || `HTTP ${res.status}`;
        const metaCode = data?.error?.code ? ` [Code ${data.error.code}]` : "";
        const metaDetails = data?.error?.error_data?.details ? ` — ${data.error.error_data.details}` : "";
        return {
          status: "failed",
          detail: `Meta Cloud API${metaCode}: ${metaErr}${metaDetails}`,
          previewMessage: message,
          rawResponse: data,
        };
      }

      const wamid = data?.messages?.[0]?.id || "accepted";
      return {
        status: "sent",
        detail: `Sent via Meta Cloud API (${wa.metaMessageType}) to +${to} • ID: ${wamid}`,
        previewMessage: message,
        rawResponse: data,
      };
    }

    if (wa.provider === "callmebot") {
      if (!wa.recipientPhone || !wa.apiKey) {
        return {
          status: "skipped",
          detail: "CallMeBot phone or API key not configured",
          previewMessage: message,
        };
      }
      const cleanPhone = wa.recipientPhone.replace(/[^\d+]/g, "");
      const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(
        cleanPhone
      )}&text=${encodeURIComponent(message)}&apikey=${encodeURIComponent(wa.apiKey)}`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`CallMeBot returned HTTP ${res.status}`);
      }
      return {
        status: "sent",
        detail: `Sent via CallMeBot to ${cleanPhone}`,
        previewMessage: message,
      };
    }

    if (wa.provider === "twilio") {
      const sid = wa.accountSid || process.env.TWILIO_ACCOUNT_SID || "";
      const token = wa.authToken || process.env.TWILIO_AUTH_TOKEN || "";
      const from = wa.fromNumber || process.env.TWILIO_WHATSAPP_FROM || "";
      const to = wa.recipientPhone;
      if (!sid || !token || !from || !to) {
        return {
          status: "skipped",
          detail: "Twilio WhatsApp credentials incomplete",
          previewMessage: message,
        };
      }
      const toFormatted = to.startsWith("whatsapp:") ? to : `whatsapp:+${to.replace(/\D/g, "")}`;
      const fromFormatted = from.startsWith("whatsapp:") ? from : `whatsapp:+${from.replace(/\D/g, "")}`;
      const auth = Buffer.from(`${sid}:${token}`).toString("base64");
      const params = new URLSearchParams({
        To: toFormatted,
        From: fromFormatted,
        Body: message,
      });
      const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Twilio error ${res.status}: ${text}`);
      }
      return {
        status: "sent",
        detail: `Sent via Twilio WhatsApp to ${toFormatted}`,
        previewMessage: message,
      };
    }

    if (wa.provider === "webhook") {
      if (!wa.webhookUrl) {
        return {
          status: "skipped",
          detail: "Webhook URL not configured",
          previewMessage: message,
        };
      }
      const res = await fetch(wa.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "new_lead",
          temperature: lead.temperature,
          lead,
          whatsappMessage: message,
        }),
      });
      if (!res.ok) {
        throw new Error(`Webhook returned HTTP ${res.status}`);
      }
      return {
        status: "sent",
        detail: `Dispatched to Webhook (${wa.webhookUrl})`,
        previewMessage: message,
      };
    }

    return {
      status: "skipped",
      detail: "Unknown WhatsApp provider",
      previewMessage: message,
    };
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : "WhatsApp dispatch failed";
    console.error("WhatsApp notification error:", errMsg);
    return {
      status: "failed",
      detail: errMsg,
      previewMessage: message,
    };
  }
}

export async function sendWhatsAppNotification(lead: Lead): Promise<WhatsAppResult> {
  const settings = await getAdminSettings();
  return dispatchWhatsAppWithConfig(lead, settings.whatsapp, false);
}
