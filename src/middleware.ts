import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/adminAuth";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Keep public lead submission open while protecting GET/PATCH lead admin actions
  if (pathname === "/api/lead" && req.method === "POST") {
    return NextResponse.next();
  }

  const authenticated = await isAdminRequest(req);

  if (pathname === "/admin/login") {
    if (authenticated) {
      return NextResponse.redirect(new URL("/admin", req.url));
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/admin")) {
    if (!authenticated) {
      const loginUrl = new URL("/admin/login", req.url);
      if (pathname !== "/admin") {
        loginUrl.searchParams.set("next", pathname);
      }
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    if (!authenticated) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: admin login required" },
        { status: 401 }
      );
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/lead/:path*",
    "/api/settings/:path*",
    "/api/landing-config/:path*",
    "/api/media/:path*",
    "/api/whatsapp/:path*",
    "/api/sms/:path*",
  ],
};
