import { NextResponse } from "next/server";
import { AuthenticationError } from "@/server/auth/session";
import { AuthorizationError, requirePermission } from "@/server/rbac/authorize";
import { applySupplierDecision } from "@/server/suppliers/repository";

const allowedDecisions = new Set(["approve", "reject", "suspend", "activate"]);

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
  const formData = await request.formData();
  const decision = readFormValue(formData, "decision");

  if (!allowedDecisions.has(decision)) {
    const { supplierId } = await context.params;
    const redirectUrl = new URL(`/admin/suppliers/${supplierId}`, request.url);
    redirectUrl.searchParams.set("error", "Unsupported supplier decision");
    return NextResponse.redirect(redirectUrl, 303);
  }

  let session;

  try {
    session = await requirePermission(decision === "suspend" ? "supplier:suspend" : "supplier:approve");
  } catch (error) {
    if (error instanceof AuthenticationError || error instanceof AuthorizationError) {
      return redirectToLogin(request);
    }

    throw error;
  }

  const { supplierId } = await context.params;
  const redirectUrl = new URL(`/admin/suppliers/${supplierId}`, request.url);

  try {
    await applySupplierDecision({
      supplierId,
      decision: decision as "approve" | "reject" | "suspend" | "activate",
      actorUserId: session.userId
    });

    redirectUrl.searchParams.set("message", `Supplier decision applied: ${decision}`);
    return NextResponse.redirect(redirectUrl, 303);
  } catch (error) {
    redirectUrl.searchParams.set(
      "error",
      error instanceof Error ? error.message : "Failed to update supplier status"
    );
    return NextResponse.redirect(redirectUrl, 303);
  }
}
