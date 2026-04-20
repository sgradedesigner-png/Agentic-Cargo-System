import { createHmac, timingSafeEqual } from "node:crypto";
import type { SessionClaims } from "@cargo-ai/contracts";

const SESSION_COOKIE_NAME = "cargo_ai_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12;

type SessionPayload = SessionClaims & {
  exp: number;
};

function secret() {
  const value = process.env.AUTH_SECRET;

  if (!value) {
    throw new Error("Missing AUTH_SECRET");
  }

  return value;
}

function sign(input: string) {
  return createHmac("sha256", secret()).update(input).digest("base64url");
}

function encode(payload: SessionPayload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = sign(body);
  return `${body}.${signature}`;
}

function decode(token: string): SessionClaims | null {
  const [body, signature] = token.split(".");

  if (!body || !signature) {
    return null;
  }

  const expected = sign(body);
  const isValid =
    signature.length === expected.length &&
    timingSafeEqual(Buffer.from(signature), Buffer.from(expected));

  if (!isValid) {
    return null;
  }

  const parsed = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as SessionPayload;

  if (parsed.exp < Math.floor(Date.now() / 1000)) {
    return null;
  }

  return {
    userId: parsed.userId,
    email: parsed.email,
    role: parsed.role
  };
}

export function createSessionToken(claims: SessionClaims) {
  return encode({
    ...claims,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS
  });
}

export function parseSessionToken(token: string | undefined) {
  if (!token) {
    return null;
  }

  try {
    return decode(token);
  } catch {
    return null;
  }
}

export function createSessionCookie(claims: SessionClaims) {
  return {
    name: SESSION_COOKIE_NAME,
    value: createSessionToken(claims),
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS
  };
}

export function destroySessionCookie() {
  return {
    name: SESSION_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0
  };
}

export { SESSION_COOKIE_NAME };
