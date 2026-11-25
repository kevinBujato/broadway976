import { NextRequest, NextResponse } from "next/server";
import { getLandingConfig, saveLandingConfig, resetLandingConfig } from "@/lib/landingConfigStore";

export async function GET() {
  try {
    const config = getLandingConfig();
    return NextResponse.json({ success: true, config });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to load landing config";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body || !Array.isArray(body.sections)) {
      return NextResponse.json(
        { success: false, message: "Invalid landing config payload" },
        { status: 400 }
      );
    }
    const saved = saveLandingConfig(body);
    return NextResponse.json({ success: true, config: saved });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to save landing config";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}

export async function POST() {
  try {
    const reset = resetLandingConfig();
    return NextResponse.json({ success: true, config: reset });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to reset landing config";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}
