export const userRoles = ["buyer", "supplier_user", "ops_admin", "super_admin"] as const;

export type UserRole = (typeof userRoles)[number];

export const permissionKeys = [
  "supplier:invite",
  "supplier:approve",
  "supplier:suspend",
  "request:create",
  "quote:submit",
  "quote:select",
  "order:update_tracking",
  "review:moderate",
  "complaint:triage"
] as const;

export type PermissionKey = (typeof permissionKeys)[number];

export type SessionClaims = {
  userId: string;
  role: UserRole;
  email: string;
};

