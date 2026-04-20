import type { PermissionKey, UserRole } from "@cargo-ai/contracts";

export const rolePermissions: Record<UserRole, PermissionKey[]> = {
  buyer: ["request:create", "quote:select"],
  supplier_user: ["quote:submit", "order:update_tracking"],
  ops_admin: [
    "supplier:invite",
    "supplier:approve",
    "supplier:suspend",
    "review:moderate",
    "complaint:triage"
  ],
  super_admin: [
    "supplier:invite",
    "supplier:approve",
    "supplier:suspend",
    "review:moderate",
    "complaint:triage"
  ]
};

