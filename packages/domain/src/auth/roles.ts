import type { UserRole } from "@cargo-ai/contracts";

export const adminRoles: UserRole[] = ["ops_admin", "super_admin"];

export function isAdminRole(role: UserRole): boolean {
  return adminRoles.includes(role);
}

