import { NextResponse } from "next/server";
import { createSessionCookie } from "@/server/auth/cookie-session";
import { findUserByEmail } from "@/server/auth/user-repository";
import { getDevUserByEmail } from "@/server/auth/dev-users";

export async function POST(request: Request) {
  const formData = await request.formData();
  const emailValue = formData.get("email");
  const email = typeof emailValue === "string" ? emailValue.trim().toLowerCase() : "";

  if (!email) {
    return NextResponse.redirect(new URL("/login", request.url), 303);
  }

  const user = (await findUserByEmail(email)) ?? getDevUserByEmail(email);

  if (!user) {
    return NextResponse.redirect(new URL("/login", request.url), 303);
  }

  const response = NextResponse.redirect(new URL(user.role === "buyer" ? "/" : "/admin", request.url), 303);
  response.cookies.set(createSessionCookie(user));

  return response;
}
