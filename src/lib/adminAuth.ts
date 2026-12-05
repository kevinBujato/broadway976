import { NextRequest, NextResponse } from "next/server";

export const ADMIN_SESSION_COOKIE = "bpl_admin_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function getConfiguredCredentials(): { username: string; password: string } | null {
  const username = (process.env.ADMIN_USERNAME || "").trim();
  const password = process.env.ADMIN_PASSWORD || "";
  if (!username || !password) return null;
  return { username, password };
}

export function isAdminAuthConfigured(): boolean {
  return getConfiguredCredentials() !== null;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(input: string): Uint8Array | null {
  if (!input || !/^[A-Za-z0-9_-]+$/.test(input)) return null;
  const padded = input.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((input.length + 3) % 4);
  try {
    const binary = atob(padded);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      out[i] = binary.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function sha256(value: string): Promise<Uint8Array> {
  const digest = await globalThis.crypto.subtle.digest("SHA-256", encoder.encode(value));
  return new Uint8Array(digest);
}

async function getSigningKey(creds: { username: string; password: string }): Promise<CryptoKey> {
  const customSecret = (process.env.ADMIN_SESSION_SECRET || "").trim();
  // Mix credentials digest so rotating ADMIN_PASSWORD invalidates existing sessions
  const keyMaterial = await sha256(`${customSecret}:${creds.username}:${creds.password}`);
  const rawKey = new Uint8Array(keyMaterial);
  return globalThis.crypto.subtle.importKey(
    "raw",
    rawKey,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function verifyCredentials(username: string, password: string): Promise<boolean> {
  const creds = getConfiguredCredentials();
  if (!creds) return false;

  const [userA, userB, passA, passB] = await Promise.all([
    sha256(username.trim()),
    sha256(creds.username),
    sha256(password),
    sha256(creds.password),
  ]);

  return constantTimeEqual(userA, userB) && constantTimeEqual(passA, passB);
}

export async function createSessionToken(username: string): Promise<string> {
  const creds = getConfiguredCredentials();
  if (!creds) {
    throw new Error("Admin authentication credentials are not configured");
  }

  const now = Math.floor(Date.now() / 1000);
  const payload = {
    u: username.trim(),
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
  };
  const encodedPayload = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const key = await getSigningKey(creds);
  const sig = await globalThis.crypto.subtle.sign("HMAC", key, encoder.encode(encodedPayload));
  const encodedSig = toBase64Url(new Uint8Array(sig));
  return `${encodedPayload}.${encodedSig}`;
}

export async function verifySessionToken(
  token: string | undefined
): Promise<{ username: string; exp: number } | null> {
  if (!token) return null;
  const creds = getConfiguredCredentials();
  if (!creds) return null;

  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0 || dotIdx === token.length - 1 || token.indexOf(".", dotIdx + 1) !== -1) {
    return null;
  }

  const encodedPayload = token.slice(0, dotIdx);
  const encodedSig = token.slice(dotIdx + 1);
  const providedSig = fromBase64Url(encodedSig);
  const payloadBytes = fromBase64Url(encodedPayload);
  if (!providedSig || !payloadBytes) return null;

  const key = await getSigningKey(creds);
  const expectedSig = new Uint8Array(
    await globalThis.crypto.subtle.sign("HMAC", key, encoder.encode(encodedPayload))
  );
  if (!constantTimeEqual(providedSig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(decoder.decode(payloadBytes)) as {
      u?: unknown;
      exp?: unknown;
    };
    const now = Math.floor(Date.now() / 1000);
    if (
      typeof parsed.u !== "string" ||
      typeof parsed.exp !== "number" ||
      parsed.exp <= now ||
      parsed.u !== creds.username
    ) {
      return null;
    }
    return { username: parsed.u, exp: parsed.exp };
  } catch {
    return null;
  }
}

export async function isAdminRequest(req: NextRequest): Promise<boolean> {
  const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token);
  return session !== null;
}

export async function requireAdminRequest(req: NextRequest): Promise<NextResponse | null> {
  if (await isAdminRequest(req)) return null;
  return NextResponse.json(
    {
      success: false,
      message: isAdminAuthConfigured()
        ? "Unauthorized: admin login required"
        : "Admin authentication is not configured (set ADMIN_USERNAME and ADMIN_PASSWORD)",
    },
    { status: 401 }
  );
}

export function setAdminSessionCookie(res: NextResponse, token: string): void {
  res.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export function clearAdminSessionCookie(res: NextResponse): void {
  res.cookies.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}
