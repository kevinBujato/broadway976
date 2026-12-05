import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { saveLead, updateLead, getLeads } from "@/lib/leadStore";
import { sendLeadNotifications } from "@/lib/emailService";
import { sendWhatsAppNotification } from "@/lib/whatsappService";
import { classifyLeadTemperature } from "@/lib/leadFunnel";
import { isAdminRequest, requireAdminRequest } from "@/lib/adminAuth";

const leadSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(7, "Please enter a valid phone number"),
  mortgagePreApproval: z.string().default("Evaluating Options"),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  scheduledDateIso: z.string().optional(),
  visitStatus: z.enum(["pending", "confirmed", "completed", "cancelled"]).optional(),
  notes: z.string().optional(),
  source: z.string().default("Hero Landing Form"),
  honeypot: z.string().optional(),
  skipNotifications: z.boolean().optional(),
});

const patchLeadSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["new", "contacted", "scheduled"]).optional(),
  visitStatus: z.enum(["pending", "confirmed", "completed", "cancelled"]).optional(),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  scheduledDateIso: z.string().optional(),
  notes: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (body.honeypot && body.honeypot.trim().length > 0) {
      console.warn("Spam bot submission blocked via Honeypot");
      return NextResponse.json({ success: true, message: "Request received" });
    }

    const parseResult = leadSchema.safeParse(body);
    if (!parseResult.success) {
      const errors = parseResult.error.flatten().fieldErrors;
      return NextResponse.json(
        { success: false, errors, message: "Validation error" },
        { status: 400 }
      );
    }

    const validData = parseResult.data;
    const temperature = classifyLeadTemperature(validData.mortgagePreApproval);

    const savedLead = await saveLead({
      fullName: validData.fullName,
      email: validData.email,
      phone: validData.phone,
      mortgagePreApproval: validData.mortgagePreApproval,
      temperature,
      preferredDate: validData.preferredDate,
      preferredTime: validData.preferredTime,
      scheduledDateIso: validData.scheduledDateIso,
      visitStatus: validData.visitStatus,
      notes: validData.notes,
      source: validData.source,
    });

    const canSkipNotifications = Boolean(validData.skipNotifications) && (await isAdminRequest(req));
    if (canSkipNotifications) {
      return NextResponse.json({
        success: true,
        message: "Appointment saved",
        leadId: savedLead.id,
        lead: savedLead,
      });
    }

    const [emailResult, whatsappResult] = await Promise.all([
      sendLeadNotifications(savedLead),
      sendWhatsAppNotification(savedLead),
    ]);

    await updateLead(savedLead.id, {
      emailPreviewUrl: emailResult.previewUrl,
      buyerEmailPreviewUrl: emailResult.buyerPreviewUrl,
      whatsappStatus: whatsappResult.status,
      whatsappDetail: whatsappResult.detail,
    });

    return NextResponse.json({
      success: true,
      message: "Showing scheduled successfully! Our Boston property specialist will contact you shortly.",
      leadId: savedLead.id,
      temperature,
      emailSent: emailResult.success,
      emailPreviewUrl: emailResult.previewUrl,
      buyerEmailPreviewUrl: emailResult.buyerPreviewUrl,
      whatsappStatus: whatsappResult.status,
      whatsappDetail: whatsappResult.detail,
    });
  } catch (error: unknown) {
    console.error("Error processing lead:", error);
    return NextResponse.json(
      { success: false, message: "An unexpected error occurred. Please try again or call (617) 388-9697." },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const authError = await requireAdminRequest(req);
  if (authError) return authError;
  try {
    const leads = await getLeads();
    return NextResponse.json({ success: true, count: leads.length, leads });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to load leads";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const authError = await requireAdminRequest(req);
  if (authError) return authError;
  try {
    const body = await req.json();
    const parsed = patchLeadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, errors: parsed.error.flatten().fieldErrors, message: "Invalid update payload" },
        { status: 400 }
      );
    }
    const { id, ...patch } = parsed.data;
    const updated = await updateLead(id, patch);
    if (!updated) {
      return NextResponse.json({ success: false, message: "Lead not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, lead: updated });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to update lead";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}
