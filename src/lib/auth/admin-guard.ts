import crypto from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const SESSION_COOKIE_NAME = "ihv_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 12;

interface AdminSessionPayload {
  email: string;
  iat: number;
  exp: number;
}

function getSessionSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.trim().length < 16) {
    return null;
  }
  return secret;
}

function safeEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function signPayload(encodedPayload: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");
}

export function verifyAdminCredentials(
  email: string,
  password: string
): { valid: boolean; error?: string } {
  const configuredEmail = process.env.ADMIN_EMAIL?.trim();
  const configuredPassword = process.env.ADMIN_PASSWORD;
  const sessionSecret = getSessionSecret();

  if (!configuredEmail || !configuredPassword || !sessionSecret) {
    return {
      valid: false,
      error:
        "Admin authentication is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD, and a strong ADMIN_SESSION_SECRET in .env.local.",
    };
  }

  const emailMatches = safeEqual(email.trim().toLowerCase(), configuredEmail.toLowerCase());
  const passwordMatches = safeEqual(password, configuredPassword);

  if (!emailMatches || !passwordMatches) {
    return { valid: false, error: "Invalid email or password." };
  }

  return { valid: true };
}

export async function createAdminSessionCookie(email: string): Promise<void> {
  const secret = getSessionSecret();
  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is not configured.");
  }

  const now = Math.floor(Date.now() / 1000);
  const payload: AdminSessionPayload = {
    email: email.trim().toLowerCase(),
    iat: now,
    exp: now + SESSION_MAX_AGE_SECONDS,
  };

  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = signPayload(encodedPayload, secret);
  const token = `${encodedPayload}.${signature}`;

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const secret = getSessionSecret();
  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!secret || !configuredEmail) {
    return null;
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) {
    return null;
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return null;
  }

  const [encodedPayload, providedSignature] = parts;
  if (!encodedPayload || !providedSignature) {
    return null;
  }

  const expectedSignature = signPayload(encodedPayload, secret);
  if (!safeEqual(providedSignature, expectedSignature)) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    );
    if (!parsed || typeof parsed !== "object") {
      return null;
    }

    const session = parsed as Partial<AdminSessionPayload>;
    const now = Math.floor(Date.now() / 1000);

    if (
      typeof session.email !== "string" ||
      typeof session.iat !== "number" ||
      typeof session.exp !== "number" ||
      session.iat > now ||
      session.exp <= now ||
      session.exp <= session.iat ||
      session.exp - session.iat > SESSION_MAX_AGE_SECONDS ||
      !safeEqual(session.email.toLowerCase(), configuredEmail)
    ) {
      return null;
    }

    return {
      email: session.email,
      iat: session.iat,
      exp: session.exp,
    };
  } catch {
    return null;
  }
}

export async function requireAdminSession(): Promise<AdminSessionPayload> {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}

export async function assertAdminSession(): Promise<AdminSessionPayload> {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("Unauthorized: Admin session required.");
  }
  return session;
}

export function verifySameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");

  if (!origin || !host) {
    return false;
  }

  try {
    const originHost = new URL(origin).host;
    return originHost.toLowerCase() === host.trim().toLowerCase();
  } catch {
    return false;
  }
}
