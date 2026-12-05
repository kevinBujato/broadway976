import { NextRequest, NextResponse } from "next/server";
import { getLandingConfig, saveLandingConfig, resetLandingConfig } from "@/lib/landingConfigStore";
import { requireAdminRequest } from "@/lib/adminAuth";

export async function GET(req: NextRequest) {
  const authError = await requireAdminRequest(req);
  if (authError) return authError;
  try {
    const config = await getLandingConfig();
    return NextResponse.json({ success: true, config });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to load landing config";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const authError = await requireAdminRequest(req);
  if (authError) return authError;
  try {
    const body = await req.json();
    if (!body || !Array.isArray(body.sections)) {
      return NextResponse.json(
        { success: false, message: "Invalid landing config payload" },
        { status: 400 }
      );
    }
    const saved = await saveLandingConfig(body);
    return NextResponse.json({ success: true, config: saved });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to save landing config";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const authError = await requireAdminRequest(req);
  if (authError) return authError;
  try {
    const reset = await resetLandingConfig();
    return NextResponse.json({ success: true, config: reset });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to reset landing config";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}
