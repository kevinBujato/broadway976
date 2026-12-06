import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { DEFAULT_ADMIN_SETTINGS, getAdminSettings, saveAdminSettings } from "@/lib/settingsStore";
import { getEmailDeliveryStatus } from "@/lib/emailService";
import { getSmsDeliveryStatus } from "@/lib/smsService";
import { requireAdminRequest } from "@/lib/adminAuth";
import { isSupabaseConfigured } from "@/lib/supabaseServer";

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
  sms: z
    .object({
      enabled: z.boolean().default(false),
      sender: z.string().default("HaverhillPL"),
      organisationPrefix: z.string().default("Haverhill Premier Living"),
      tag: z.string().default("lead-tour-confirmation"),
      defaultCountryCode: z.string().default("1"),
      unicodeEnabled: z.boolean().default(false),
      messageTemplate: z.string().min(1),
    })
    .default(DEFAULT_ADMIN_SETTINGS.sms),
});

export async function GET(req: NextRequest) {
  const authError = await requireAdminRequest(req);
  if (authError) return authError;
  try {
    const settings = await getAdminSettings();
    const [emailStatus, smsStatus] = await Promise.all([
      getEmailDeliveryStatus(settings),
      getSmsDeliveryStatus(settings),
    ]);
    return NextResponse.json({
      success: true,
      settings,
      emailStatus,
      smsStatus,
      storageMode: isSupabaseConfigured() ? "supabase" : "local_json",
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to load settings";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const authError = await requireAdminRequest(req);
  if (authError) return authError;
  try {
    const body = await req.json();
    const parsed = settingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, errors: parsed.error.flatten().fieldErrors, message: "Invalid settings payload" },
        { status: 400 }
      );
    }

    const saved = await saveAdminSettings(parsed.data);
    const [emailStatus, smsStatus] = await Promise.all([
      getEmailDeliveryStatus(saved),
      getSmsDeliveryStatus(saved),
    ]);
    return NextResponse.json({
      success: true,
      settings: saved,
      emailStatus,
      smsStatus,
      storageMode: isSupabaseConfigured() ? "supabase" : "local_json",
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to save settings";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  return POST(req);
}
