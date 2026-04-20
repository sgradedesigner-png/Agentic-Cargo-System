import type { SessionClaims } from "@cargo-ai/contracts";
import { cookies } from "next/headers";
import { parseSessionToken, SESSION_COOKIE_NAME } from "./cookie-session";

export class AuthenticationError extends Error {
  constructor(message = "Authentication required") {
    super(message);
    this.name = "AuthenticationError";
  }
}

export async function getSession(): Promise<SessionClaims | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return parseSessionToken(token);
}

export async function requireSession(): Promise<SessionClaims> {
  const session = await getSession();

  if (!session) {
    throw new AuthenticationError();
  }

  return session;
}
