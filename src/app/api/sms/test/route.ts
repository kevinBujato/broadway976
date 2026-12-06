import { NextRequest, NextResponse } from "next/server";
import { dispatchBrevoSmsWithConfig } from "@/lib/smsService";
import { BrevoSmsSettings, getAdminSettings } from "@/lib/settingsStore";
import { Lead } from "@/lib/leadStore";
import { requireAdminRequest } from "@/lib/adminAuth";

export async function POST(req: NextRequest) {
  const authError = await requireAdminRequest(req);
  if (authError) return authError;

  try {
    const body = await req.json().catch(() => ({}));
    const testPhone = typeof body?.testPhone === "string" ? body.testPhone.trim() : "";

    if (!testPhone) {
      return NextResponse.json(
        {
          success: false,
          status: "failed",
          detail: "Please enter a destination phone number for the test SMS.",
        },
        { status: 400 }
      );
    }

    const currentSettings = await getAdminSettings();
    const smsConfig: BrevoSmsSettings = {
      ...currentSettings.sms,
      ...(body?.sms || {}),
    };

    const sampleLead: Lead = {
      id: "test_sms",
      fullName: "Kevin",
      email: currentSettings.adminEmail || "test@example.com",
      phone: testPhone,
      mortgagePreApproval: "Yes - Pre-Approved",
      temperature: "hot",
      preferredDate: "Sun, Dec 6",
      preferredTime: "Morning (9:00 AM - 12:00 PM)",
      scheduledDateIso: "2026-12-06",
      visitStatus: "pending",
      createdAt: new Date().toISOString(),
      status: "scheduled",
      source: "Admin Brevo SMS Test",
    };

    const result = await dispatchBrevoSmsWithConfig(sampleLead, smsConfig, true);
    return NextResponse.json({
      success: result.status === "sent",
      ...result,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to test Brevo SMS";
    return NextResponse.json(
      { success: false, status: "failed", detail: msg },
      { status: 500 }
    );
  }
}
