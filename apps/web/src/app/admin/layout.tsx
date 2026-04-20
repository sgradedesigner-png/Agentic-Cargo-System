import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { AuthenticationError } from "@/server/auth/session";
import { AuthorizationError, requireAdminSession } from "@/server/rbac/authorize";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  try {
    await requireAdminSession();
  } catch (error) {
    if (error instanceof AuthenticationError || error instanceof AuthorizationError) {
      redirect("/login");
    }

    throw error;
  }

  return <>{children}</>;
}

