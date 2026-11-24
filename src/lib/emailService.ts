import nodemailer, { Transporter } from "nodemailer";
import { Lead } from "./leadStore";
import { getAdminSettings } from "./settingsStore";
import { renderFunnelText, LeadTemperature } from "./leadFunnel";

const TEMP_LABELS: Record<LeadTemperature, { badge: string; bg: string; fg: string }> = {
  hot: { badge: "🔥 HOT LEAD (Caliente)", bg: "#fee2e2", fg: "#b91c1c" },
  warm: { badge: "🌤️ WARM LEAD (Tibio)", bg: "#fef3c7", fg: "#b45309" },
  cold: { badge: "❄️ COLD LEAD (Frío)", bg: "#e0f2fe", fg: "#0369a1" },
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendLeadNotifications(
  lead: Lead
): Promise<{ success: boolean; previewUrl?: string; buyerPreviewUrl?: string; error?: string }> {
  try {
    const settings = getAdminSettings();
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

    const agentEmail = settings.adminEmail || process.env.AGENT_NOTIFICATION_EMAIL || "joelrubiera@gmail.com";
    const dateFormatted = lead.preferredDate
      ? `${lead.preferredDate} at ${lead.preferredTime || "Flexible"}`
      : "Immediate Callback / Virtual Tour";
    const tempInfo = TEMP_LABELS[lead.temperature] || TEMP_LABELS.warm;

    let previewUrl: string | undefined;
    let buyerPreviewUrl: string | undefined;

    // 1. Admin Notification Email
    if (settings.autoSendAdminEmail) {
      const agentMailOptions = {
        from: `"Boston Premier Living - 976 Broadway" <leads@bostonpremierliving.com>`,
        to: agentEmail,
        replyTo: lead.email,
        subject: `${tempInfo.badge} — ${lead.fullName} (976 Broadway)`,
        html: `
          <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
            <div style="background-color: #0b1528; padding: 24px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 22px; letter-spacing: 1px;">BOSTON PREMIER LIVING</h1>
              <p style="color: #d95a32; margin: 6px 0 0; font-size: 14px; font-weight: bold;">NEW QUALIFIED BUYER LEAD</p>
            </div>
            
            <div style="padding: 28px 24px;">
              <div style="margin-bottom: 18px;">
                <span style="display: inline-block; background: ${tempInfo.bg}; color: ${tempInfo.fg}; padding: 6px 12px; border-radius: 999px; font-weight: bold; font-size: 13px;">
                  ${tempInfo.badge}
                </span>
              </div>

              <h2 style="color: #0b1528; font-size: 18px; margin-top: 0;">Buyer Details:</h2>
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
                <tr style="border-bottom: 1px solid #f1f5f9;">
                  <td style="padding: 10px 0; font-weight: bold; color: #64748b; width: 38%;">Full Name:</td>
                  <td style="padding: 10px 0; color: #0b1528; font-size: 16px;"><strong>${escapeHtml(lead.fullName)}</strong></td>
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
                  <td style="padding: 10px 0; font-weight: bold; color: #64748b;">Financing Selection:</td>
                  <td style="padding: 10px 0; color: #0b1528;">
                    <span style="background: #e0f2fe; color: #0369a1; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 13px;">${escapeHtml(lead.mortgagePreApproval)}</span>
                  </td>
                </tr>
                <tr style="border-bottom: 1px solid #f1f5f9;">
                  <td style="padding: 10px 0; font-weight: bold; color: #64748b;">Preferred Tour Time:</td>
                  <td style="padding: 10px 0; color: #0b1528;"><strong>${escapeHtml(dateFormatted)}</strong></td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; font-weight: bold; color: #64748b;">Lead Source:</td>
                  <td style="padding: 10px 0; color: #64748b;">${escapeHtml(lead.source || "Landing Page Hero Form")}</td>
                </tr>
              </table>

              <div style="background-color: #f8fafc; border-left: 4px solid #d95a32; padding: 14px; border-radius: 4px; margin-bottom: 24px;">
                <p style="margin: 0; font-size: 14px; color: #334155;"><strong>Property:</strong> 976 Broadway, Haverhill MA 01832 (Greater Boston)</p>
                <p style="margin: 4px 0 0; font-size: 13px; color: #64748b;">Specs: 3 Beds | 2.5 Baths | 2,592 SF | 2-Car Garage | 12-Mo Warranty</p>
              </div>
            </div>

            <div style="background-color: #f1f5f9; padding: 14px 24px; text-align: center; font-size: 12px; color: #94a3b8;">
              Notification sent automatically by Boston Premier Living Landing Engine • Equal Housing Opportunity
            </div>
          </div>
        `,
      };

      const adminInfo = await transporter.sendMail(agentMailOptions);
      if (isTestAccount) {
        previewUrl = nodemailer.getTestMessageUrl(adminInfo) || undefined;
      }
    }

    // 2. Tailored Funnel Auto-Responder Email to Buyer (Hot / Warm / Cold)
    if (settings.autoSendBuyerEmail && lead.email) {
      const tpl = settings.funnelTemplates[lead.temperature] || settings.funnelTemplates.warm;
      const vars = {
        fullName: lead.fullName,
        phone: lead.phone,
        email: lead.email,
        financing: lead.mortgagePreApproval,
        tourSlot: dateFormatted,
      };
      const renderedSubject = renderFunnelText(tpl.subject, vars);
      const renderedBodyHtml = escapeHtml(renderFunnelText(tpl.body, vars)).replace(/\n/g, "<br/>");

      const buyerMailOptions = {
        from: `"Joel Rubiera • Boston Premier Living" <leads@bostonpremierliving.com>`,
        to: lead.email,
        replyTo: agentEmail,
        subject: renderedSubject,
        html: `
          <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
            <div style="background-color: #0b1528; padding: 24px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 22px; letter-spacing: 1px;">BOSTON PREMIER LIVING</h1>
              <p style="color: #d95a32; margin: 6px 0 0; font-size: 13px; font-weight: bold;">976 BROADWAY • TURNKEY COLONIAL HOME</p>
            </div>
            <div style="padding: 28px 24px; color: #1e293b; font-size: 15px; line-height: 1.65;">
              ${renderedBodyHtml}
              <div style="margin-top: 24px; padding: 14px; background: #faf8f5; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 13px; color: #475569;">
                <strong>976 Broadway Highlights:</strong> 3 Bedrooms • 2.5 Baths • 2,592 Sq Ft • 2-Car Garage • 12-Month Builder Warranty
              </div>
            </div>
            <div style="background-color: #f1f5f9; padding: 14px 24px; text-align: center; font-size: 12px; color: #94a3b8;">
              Boston Premier Living • Call/Text (617) 388-9697 • Equal Housing Opportunity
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
      console.log(`📧 LEAD FUNNEL EMAILS DISPATCHED (${lead.temperature.toUpperCase()})`);
      console.log(`➡️ Admin Email (${agentEmail}): ${previewUrl || "disabled"}`);
      console.log(`➡️ Buyer Funnel Email (${lead.email}): ${buyerPreviewUrl || "disabled"}`);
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
