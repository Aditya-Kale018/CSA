import crypto from "crypto";
import { cookies } from "next/headers";
import type { AdminRole, AdminSession } from "./types";

const SESSION_COOKIE = "csa_admin_session";

const LOCAL_DEV_ACCOUNTS: Array<{
  email: string;
  password: string;
  name: string;
  role: AdminRole;
}> = [
  {
    email: process.env.CSA_ADMIN_EMAIL || "admin@csa.vit.edu",
    password: process.env.CSA_ADMIN_PASSWORD || "CSA-VitPune-2026!",
    name: "CSA Super Admin",
    role: "super_admin",
  },
  {
    email: "events@csa.vit.edu",
    password: process.env.CSA_EVENTS_PASSWORD || "CSA-Events-2026!",
    name: "Events Coordinator",
    role: "event_manager",
  },
  {
    email: "content@csa.vit.edu",
    password: process.env.CSA_CONTENT_PASSWORD || "CSA-Content-2026!",
    name: "Content Editor",
    role: "content_editor",
  },
];

function getSessionSecret(): string {
  return (
    process.env.CSA_SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    "csa-vit-pune-local-dev-secret-change-in-production"
  );
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function createSessionToken(session: AdminSession): string {
  const payloadB64 = Buffer.from(
    JSON.stringify({
      ...session,
      exp: Date.now() + 1000 * 60 * 60 * 12,
    }),
    "utf8"
  ).toString("base64url");
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifySessionToken(token: string): AdminSession | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  const expected = signPayload(payloadB64);
  if (
    sig.length !== expected.length ||
    !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))
  ) {
    return null;
  }
  try {
    const decoded = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as AdminSession & { exp?: number };
    if (!decoded.exp || decoded.exp < Date.now()) return null;
    return {
      email: decoded.email,
      name: decoded.name,
      role: decoded.role,
      authMode: decoded.authMode,
    };
  } catch {
    return null;
  }
}

export function authenticateLocalAdmin(
  email: string,
  password: string
): AdminSession | null {
  const normalized = email.trim().toLowerCase();
  const match = LOCAL_DEV_ACCOUNTS.find(
    (acc) => acc.email.toLowerCase() === normalized && acc.password === password
  );
  if (!match) return null;
  return {
    email: match.email,
    name: match.name,
    role: match.role,
    authMode: "local-session",
  };
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function setAdminSessionCookie(session: AdminSession) {
  const cookieStore = await cookies();
  const token = createSessionToken(session);
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
}

export async function clearAdminSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export function canAccessSection(
  role: AdminRole,
  section:
    | "overview"
    | "events"
    | "registrations"
    | "team"
    | "projects"
    | "gallery"
    | "resources"
    | "announcements"
    | "achievements"
    | "messages"
    | "settings"
): boolean {
  if (role === "super_admin") return true;
  if (role === "event_manager") {
    return [
      "overview",
      "events",
      "registrations",
      "announcements",
      "gallery",
    ].includes(section);
  }
  if (role === "content_editor") {
    return [
      "overview",
      "team",
      "projects",
      "gallery",
      "resources",
      "announcements",
      "achievements",
    ].includes(section);
  }
  return false;
}
