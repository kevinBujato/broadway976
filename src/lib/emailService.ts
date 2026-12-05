import nodemailer, { Transporter } from "nodemailer";
import { Lead } from "./leadStore";
import { AdminSettings, DEFAULT_ADMIN_SETTINGS, getAdminSettings } from "./settingsStore";
import { renderFunnelText, LeadTemperature } from "./leadFunnel";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TEMP_LABELS: Record<LeadTemperature, { badge: string; bg: string; fg: string }> = {
  hot: { badge: "HOT LEAD (Pre-Approved / Cash)", bg: "#fee2e2", fg: "#b91c1c" },
  warm: { badge: "WARM LEAD (With Lender)", bg: "#fef3c7", fg: "#b45309" },
  cold: { badge: "COLD LEAD (Financing Assistance)", bg: "#e0f2fe", fg: "#0369a1" },
};

export interface EmailDeliveryStatus {
  configured: boolean;
  mode: "smtp" | "ethereal_test";
  smtpHost: string;
  smtpPort: number;
  fromAddress: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatFromHeader(name: string, email: string): string {
  const cleanName = name.replace(/["\r\n]/g, "").trim();
  const cleanEmail = email.replace(/[\r\n<>]/g, "").trim();
  return cleanName ? `"${cleanName}" <${cleanEmail}>` : cleanEmail;
}

export function resolveMailSender(settings?: AdminSettings): string {
  const s = settings || DEFAULT_ADMIN_SETTINGS;
  const displayName = (s.senderName || "Joel Rubiera • Haverhill Premier Living").trim();

  // 1. Explicit env override takes precedence when domain is ready
  const envFrom = (process.env.SMTP_FROM || "").trim();
  if (envFrom) {
    if (envFrom.includes("<") && envFrom.includes(">")) return envFrom;
    if (EMAIL_RE.test(envFrom)) return formatFromHeader(displayName, envFrom);
  }

  // 2. Non-secret sender configured in Admin Settings (e.g. leads@yourdomain.com)
  const customEmail = (s.senderEmail || "").trim();
  if (EMAIL_RE.test(customEmail)) {
    return formatFromHeader(displayName, customEmail);
  }

  // 3. Fallback to SMTP_USER when using direct Gmail / Google Workspace SMTP
  const smtpUser = (process.env.SMTP_USER || "").trim();
  if (EMAIL_RE.test(smtpUser)) {
    return formatFromHeader(displayName, smtpUser);
  }

  // 4. Local Ethereal preview fallback (no real external delivery)
  return formatFromHeader(displayName, "leads@yourdomain.example");
}

export async function getEmailDeliveryStatus(settings?: AdminSettings): Promise<EmailDeliveryStatus> {
  const resolvedSettings = settings || (await getAdminSettings());
  const configured = Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
  );
  return {
    configured,
    mode: configured ? "smtp" : "ethereal_test",
    smtpHost: process.env.SMTP_HOST || "smtp.ethereal.email",
    smtpPort: Number(process.env.SMTP_PORT) || 587,
    fromAddress: resolveMailSender(resolvedSettings),
  };
}

export async function sendLeadNotifications(
  lead: Lead
): Promise<{ success: boolean; previewUrl?: string; buyerPreviewUrl?: string; error?: string }> {
  try {
    const settings = await getAdminSettings();
    let transporter: Transporter;
    let isTestAccount = false;

    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    } else {
      const testAccount = await nodemailer.createTestAccount();
      isTestAccount = true;
      transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
    }

    const agentEmail =
      settings.adminEmail || process.env.AGENT_NOTIFICATION_EMAIL || "joelrubiera@gmail.com";
    const replyToAddress =
      (settings.replyToEmail || "").trim() && EMAIL_RE.test((settings.replyToEmail || "").trim())
        ? settings.replyToEmail.trim()
        : agentEmail;
    const fromHeader = resolveMailSender(settings);

    const dateFormatted = lead.preferredDate
      ? `${lead.preferredDate} at ${lead.preferredTime || "Flexible"}`
      : "Immediate Callback / Virtual Tour";
    const tempInfo = TEMP_LABELS[lead.temperature] || TEMP_LABELS.warm;

    let previewUrl: string | undefined;
    let buyerPreviewUrl: string | undefined;

    // 1. Admin Notification Email (Multipart text + html)
    if (settings.autoSendAdminEmail && EMAIL_RE.test(agentEmail)) {
      const adminPlainText = [
        "HAVERHILL PREMIER LIVING — NEW BUYER LEAD",
        `Tier: ${tempInfo.badge}`,
        `Full Name: ${lead.fullName}`,
        `Phone: ${lead.phone}`,
        `Email: ${lead.email}`,
        `Financing: ${lead.mortgagePreApproval}`,
        `Preferred Tour: ${dateFormatted}`,
        `Source: ${lead.source || "Landing Page Hero Form"}`,
        "",
        "Property: 976 Broadway, Haverhill, MA 01832",
      ].join("\n");

      const agentMailOptions = {
        from: fromHeader,
        to: agentEmail,
        replyTo: EMAIL_RE.test(lead.email || "") ? lead.email : replyToAddress,
        subject: `[${lead.temperature.toUpperCase()}] New Inquiry: ${lead.fullName} — 976 Broadway`,
        headers: {
          "X-Entity-Ref-ID": `admin-${lead.id}`,
        },
        text: adminPlainText,
        html: `
          <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
            <div style="background-color: #0b1528; padding: 22px 24px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 20px; letter-spacing: 0.8px;">HAVERHILL PREMIER LIVING</h1>
              <p style="color: #d95a32; margin: 6px 0 0; font-size: 13px; font-weight: bold;">NEW BUYER INQUIRY</p>
            </div>
            
            <div style="padding: 26px 24px;">
              <div style="margin-bottom: 18px;">
                <span style="display: inline-block; background: ${tempInfo.bg}; color: ${tempInfo.fg}; padding: 6px 12px; border-radius: 999px; font-weight: bold; font-size: 12px;">
                  ${tempInfo.badge}
                </span>
              </div>

              <h2 style="color: #0b1528; font-size: 17px; margin-top: 0;">Buyer Details</h2>
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 22px;">
                <tr style="border-bottom: 1px solid #f1f5f9;">
                  <td style="padding: 10px 0; font-weight: bold; color: #64748b; width: 38%;">Full Name:</td>
                  <td style="padding: 10px 0; color: #0b1528; font-size: 15px;"><strong>${escapeHtml(lead.fullName)}</strong></td>
                </tr>
                <tr style="border-bottom: 1px solid #f1f5f9;">
                  <td style="padding: 10px 0; font-weight: bold; color: #64748b;">Phone:</td>
                  <td style="padding: 10px 0; color: #0b1528;"><a href="tel:${escapeHtml(lead.phone)}" style="color: #d95a32; text-decoration: none; font-weight: bold;">${escapeHtml(lead.phone)}</a></td>
                </tr>
                <tr style="border-bottom: 1px solid #f1f5f9;">
                  <td style="padding: 10px 0; font-weight: bold; color: #64748b;">Email:</td>
                  <td style="padding: 10px 0; color: #0b1528;"><a href="mailto:${escapeHtml(lead.email)}" style="color: #2563eb; text-decoration: none;">${escapeHtml(lead.email)}</a></td>
                </tr>
                <tr style="border-bottom: 1px solid #f1f5f9;">
                  <td style="padding: 10px 0; font-weight: bold; color: #64748b;">Financing:</td>
                  <td style="padding: 10px 0; color: #0b1528;">
                    <span style="background: #e0f2fe; color: #0369a1; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 12px;">${escapeHtml(lead.mortgagePreApproval)}</span>
                  </td>
                </tr>
                <tr style="border-bottom: 1px solid #f1f5f9;">
                  <td style="padding: 10px 0; font-weight: bold; color: #64748b;">Preferred Tour:</td>
                  <td style="padding: 10px 0; color: #0b1528;"><strong>${escapeHtml(dateFormatted)}</strong></td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; font-weight: bold; color: #64748b;">Lead Source:</td>
                  <td style="padding: 10px 0; color: #64748b;">${escapeHtml(lead.source || "Landing Page Hero Form")}</td>
                </tr>
              </table>

              <div style="background-color: #f8fafc; border-left: 4px solid #d95a32; padding: 14px; border-radius: 4px;">
                <p style="margin: 0; font-size: 13px; color: #334155;"><strong>Property:</strong> 976 Broadway, Haverhill, MA 01832</p>
                <p style="margin: 4px 0 0; font-size: 12px; color: #64748b;">3 Beds | 2.5 Baths | 2,592 SF | 2-Car Garage | 12-Month Warranty</p>
              </div>
            </div>

            <div style="background-color: #f1f5f9; padding: 14px 24px; text-align: center; font-size: 12px; color: #64748b;">
              976 Broadway, Haverhill, MA 01832 • Equal Housing Opportunity
            </div>
          </div>
        `,
      };

      const adminInfo = await transporter.sendMail(agentMailOptions);
      if (isTestAccount) {
        previewUrl = nodemailer.getTestMessageUrl(adminInfo) || undefined;
      }
    }

    // 2. Tailored Funnel Auto-Responder Email to Buyer (Multipart text + html, anti-bounce check)
    if (settings.autoSendBuyerEmail && EMAIL_RE.test(lead.email || "")) {
      const tpl = settings.funnelTemplates[lead.temperature] || settings.funnelTemplates.warm;
      const vars = {
        fullName: lead.fullName,
        phone: lead.phone,
        email: lead.email,
        financing: lead.mortgagePreApproval,
        tourSlot: dateFormatted,
      };
      const renderedSubject = renderFunnelText(tpl.subject, vars);
      const renderedBodyText = renderFunnelText(tpl.body, vars);
      const renderedBodyHtml = escapeHtml(renderedBodyText).replace(/\n/g, "<br/>");

      const buyerPlainText = [
        renderedBodyText,
        "",
        "---",
        "Property Details: 976 Broadway, Haverhill, MA 01832",
        "3 Bedrooms | 2.5 Baths | 2,592 Sq Ft | 2-Car Garage | 12-Month Builder Warranty",
        "Direct Phone/Text: (617) 388-9697",
        "",
        "You received this message because you requested property information or a tour on our website.",
        "Reply STOP to unsubscribe from follow-up emails.",
      ].join("\n");

      const buyerMailOptions = {
        from: fromHeader,
        to: lead.email.trim(),
        replyTo: replyToAddress,
        subject: renderedSubject,
        headers: {
          "X-Entity-Ref-ID": `buyer-${lead.id}`,
        },
        text: buyerPlainText,
        html: `
          <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
            <div style="background-color: #0b1528; padding: 22px 24px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 20px; letter-spacing: 0.8px;">HAVERHILL PREMIER LIVING</h1>
              <p style="color: #d95a32; margin: 6px 0 0; font-size: 12px; font-weight: bold;">976 BROADWAY • HAVERHILL, MA 01832</p>
            </div>
            <div style="padding: 26px 24px; color: #1e293b; font-size: 15px; line-height: 1.65;">
              ${renderedBodyHtml}
              <div style="margin-top: 24px; padding: 14px; background: #faf8f5; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 13px; color: #475569;">
                <strong>976 Broadway Highlights:</strong> 3 Bedrooms • 2.5 Baths • 2,592 Sq Ft • 2-Car Garage • 12-Month Builder Warranty
              </div>
            </div>
            <div style="background-color: #f8fafc; padding: 14px 24px; border-top: 1px solid #e2e8f0; text-align: center; font-size: 11px; color: #64748b; line-height: 1.5;">
              <div>Haverhill Premier Living • 976 Broadway, Haverhill, MA 01832 • (617) 388-9697</div>
              <div style="margin-top: 4px;">You received this message because you requested details on our website. Reply STOP to opt out.</div>
            </div>
          </div>
        `,
      };

      const buyerInfo = await transporter.sendMail(buyerMailOptions);
      if (isTestAccount) {
        buyerPreviewUrl = nodemailer.getTestMessageUrl(buyerInfo) || undefined;
      }
    }

    if (isTestAccount) {
      console.log("=================================================");
      console.log(`LEAD FUNNEL EMAILS DISPATCHED (${lead.temperature.toUpperCase()})`);
      console.log(`Admin Email (${agentEmail}): ${previewUrl || "disabled"}`);
      console.log(`Buyer Funnel Email (${lead.email}): ${buyerPreviewUrl || "disabled"}`);
      console.log("=================================================");
    }

    return {
      success: true,
      previewUrl,
      buyerPreviewUrl,
    };
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : "Email dispatch failed";
    console.error("Failed to dispatch email:", error);
    return {
      success: false,
      error: errorMsg,
    };
  }
}
