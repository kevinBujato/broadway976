import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSettings, saveAdminSettings } from "@/lib/settingsStore";
import { getEmailDeliveryStatus } from "@/lib/emailService";

const funnelTemplateSchema = z.object({
  subject: z.string().min(1),
  body: z.string().min(1),
});

const settingsSchema = z.object({
  adminEmail: z.string().email("Please enter a valid admin notification email"),
  senderName: z.string().default("Joel Rubiera • Haverhill Premier Living"),
  senderEmail: z.string().default(""),
  replyToEmail: z.string().default(""),
  autoSendAdminEmail: z.boolean(),
  autoSendBuyerEmail: z.boolean(),
  funnelTemplates: z.object({
    hot: funnelTemplateSchema,
    warm: funnelTemplateSchema,
    cold: funnelTemplateSchema,
  }),
  whatsapp: z.object({
    enabled: z.boolean(),
    provider: z.enum(["meta_cloud", "callmebot", "twilio", "webhook"]),
    recipientPhone: z.string().default(""),
    apiKey: z.string().default(""),
    accountSid: z.string().default(""),
    authToken: z.string().default(""),
    fromNumber: z.string().default(""),
    metaPhoneNumberId: z.string().default(""),
    metaWabaId: z.string().default(""),
    metaAccessToken: z.string().default(""),
    metaApiVersion: z.string().default("v21.0"),
    metaMessageType: z.enum(["template", "text"]).default("template"),
    metaTemplateName: z.string().default("hello_world"),
    metaTemplateLanguage: z.string().default("en_US"),
    metaIncludeTemplateParams: z.boolean().default(false),
    webhookUrl: z.string().default(""),
  }),
});

export async function GET() {
  try {
    const settings = getAdminSettings();
    const emailStatus = getEmailDeliveryStatus();
    return NextResponse.json({ success: true, settings, emailStatus });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to load settings";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = settingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, errors: parsed.error.flatten().fieldErrors, message: "Invalid settings payload" },
        { status: 400 }
      );
    }

    const saved = saveAdminSettings(parsed.data);
    const emailStatus = getEmailDeliveryStatus();
    return NextResponse.json({ success: true, settings: saved, emailStatus });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to save settings";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  return POST(req);
}
