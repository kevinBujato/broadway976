import { NextRequest, NextResponse } from "next/server";
import { dispatchWhatsAppWithConfig } from "@/lib/whatsappService";
import { getAdminSettings, WhatsAppSettings } from "@/lib/settingsStore";
import { Lead } from "@/lib/leadStore";
import { requireAdminRequest } from "@/lib/adminAuth";

export async function POST(req: NextRequest) {
  const authError = await requireAdminRequest(req);
  if (authError) return authError;
  try {
    const body = await req.json().catch(() => ({}));
    const currentSettings = await getAdminSettings();
    const waConfig: WhatsAppSettings = {
      ...currentSettings.whatsapp,
      ...(body?.whatsapp || {}),
    };

    const sampleLead: Lead = {
      id: "test_whatsapp",
      fullName: "Test Buyer (VIP)",
      email: currentSettings.adminEmail || "test@example.com",
      phone: "(617) 555-0199",
      mortgagePreApproval: "Yes - Pre-Approved",
      temperature: "hot",
      preferredDate: "Nov 26",
      preferredTime: "11:00 AM (Morning)",
      scheduledDateIso: "2026-11-26",
      visitStatus: "confirmed",
      createdAt: new Date().toISOString(),
      status: "new",
      source: "Admin WhatsApp Test",
    };

    const result = await dispatchWhatsAppWithConfig(sampleLead, waConfig, true);
    return NextResponse.json({
      success: result.status === "sent",
      ...result,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to test WhatsApp notification";
    return NextResponse.json({ success: false, status: "failed", detail: msg }, { status: 500 });
  }
}
