import { NextResponse } from "next/server";
import { AuthenticationError } from "@/server/auth/session";
import { AuthorizationError, requirePermission } from "@/server/rbac/authorize";
import { createSupplierInvitation } from "@/server/suppliers/repository";

function readFormValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function redirectToLogin(request: Request) {
  return NextResponse.redirect(new URL("/login", request.url), 303);
}

export async function POST(request: Request) {
  let session;

  try {
    session = await requirePermission("supplier:invite");
  } catch (error) {
    if (error instanceof AuthenticationError || error instanceof AuthorizationError) {
      return redirectToLogin(request);
    }

    throw error;
  }

  const formData = await request.formData();
  const email = readFormValue(formData, "email").toLowerCase();
  const redirectUrl = new URL("/admin/suppliers", request.url);

  if (!email) {
    redirectUrl.searchParams.set("error", "Supplier email is required");
    return NextResponse.redirect(redirectUrl, 303);
  }

  try {
    const invitation = await createSupplierInvitation({
      email,
      invitedByUserId: session.userId,
      appUrl: new URL(request.url).origin
    });

    redirectUrl.searchParams.set("message", `Invitation created for ${invitation.email}`);
    redirectUrl.searchParams.set("invited", invitation.email);
    redirectUrl.searchParams.set("inviteUrl", invitation.inviteUrl);
    return NextResponse.redirect(redirectUrl, 303);
  } catch (error) {
    redirectUrl.searchParams.set(
      "error",
      error instanceof Error ? error.message : "Failed to create supplier invitation"
    );
    return NextResponse.redirect(redirectUrl, 303);
  }
}
