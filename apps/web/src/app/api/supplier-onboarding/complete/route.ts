import { NextResponse } from "next/server";
import { completeSupplierOnboarding, parseOnboardingForm } from "@/server/suppliers/repository";

function readFormValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const token = readFormValue(formData, "token");

  try {
    const input = parseOnboardingForm(formData);
    await completeSupplierOnboarding(input);

    const redirectUrl = new URL("/login", request.url);
    redirectUrl.searchParams.set(
      "message",
      "Supplier onboarding submitted. Ops review must complete before activation."
    );
    return NextResponse.redirect(redirectUrl, 303);
  } catch (error) {
    const redirectUrl = new URL("/supplier/onboarding", request.url);

    if (token) {
      redirectUrl.searchParams.set("token", token);
    }

    redirectUrl.searchParams.set(
      "error",
      error instanceof Error ? error.message : "Failed to submit supplier onboarding"
    );

    return NextResponse.redirect(redirectUrl, 303);
  }
}
