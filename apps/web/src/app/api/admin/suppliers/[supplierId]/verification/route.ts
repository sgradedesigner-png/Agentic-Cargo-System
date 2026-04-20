import { NextResponse } from "next/server";
import { AuthenticationError } from "@/server/auth/session";
import { AuthorizationError, requirePermission } from "@/server/rbac/authorize";
import { updateSupplierVerification } from "@/server/suppliers/repository";

const allowedStatuses = new Set(["pending", "passed", "failed"]);

function readFormValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function redirectToLogin(request: Request) {
  return NextResponse.redirect(new URL("/login", request.url), 303);
}

export async function POST(
  request: Request,
  context: { params: Promise<{ supplierId: string }> }
) {
  let session;

  try {
    session = await requirePermission("supplier:approve");
  } catch (error) {
    if (error instanceof AuthenticationError || error instanceof AuthorizationError) {
      return redirectToLogin(request);
    }

    throw error;
  }

  const { supplierId } = await context.params;
  const redirectUrl = new URL(`/admin/suppliers/${supplierId}`, request.url);
  const formData = await request.formData();
  const verificationId = readFormValue(formData, "verificationId");
  const status = readFormValue(formData, "status");
  const notes = readFormValue(formData, "notes");

  if (!verificationId || !allowedStatuses.has(status)) {
    redirectUrl.searchParams.set("error", "Verification form is incomplete");
    return NextResponse.redirect(redirectUrl, 303);
  }

  try {
    await updateSupplierVerification({
      supplierId,
      verificationId,
      status: status as "pending" | "passed" | "failed",
      notes,
      reviewedByUserId: session.userId
    });

    redirectUrl.searchParams.set("message", "Verification item updated");
    return NextResponse.redirect(redirectUrl, 303);
  } catch (error) {
    redirectUrl.searchParams.set(
      "error",
      error instanceof Error ? error.message : "Failed to update verification item"
    );
    return NextResponse.redirect(redirectUrl, 303);
  }
}
