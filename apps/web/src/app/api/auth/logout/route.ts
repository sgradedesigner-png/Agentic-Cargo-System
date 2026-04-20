import { NextResponse } from "next/server";
import { destroySessionCookie } from "@/server/auth/cookie-session";

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/login", request.url), 303);
  response.cookies.set(destroySessionCookie());
  return response;
}
