import { NextRequest, NextResponse } from "next/server";
import {
  createSessionToken,
  isAdminAuthConfigured,
  isAdminRequest,
  setAdminSessionCookie,
  verifyCredentials,
} from "@/lib/adminAuth";

export async function GET(req: NextRequest) {
  const configured = isAdminAuthConfigured();
  const authenticated = configured ? await isAdminRequest(req) : false;
  return NextResponse.json({
    configured,
    authenticated,
  });
}

export async function POST(req: NextRequest) {
  try {
    if (!isAdminAuthConfigured()) {
      return NextResponse.json(
        {
          success: false,
          code: "AUTH_NOT_CONFIGURED",
          message:
            "Admin credentials are not configured on the server. Set ADMIN_USERNAME and ADMIN_PASSWORD.",
        },
        { status: 503 }
      );
    }

    const body = await req.json().catch(() => null);
    const username = typeof body?.username === "string" ? body.username.trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!username || !password) {
      return NextResponse.json(
        { success: false, message: "Username and password are required." },
        { status: 400 }
      );
    }

    const valid = await verifyCredentials(username, password);
    if (!valid) {
      return NextResponse.json(
        { success: false, message: "Invalid username or password." },
        { status: 401 }
      );
    }

    const token = await createSessionToken(username);
    const res = NextResponse.json({ success: true, username });
    setAdminSessionCookie(res, token);
    return res;
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Authentication failed";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}
