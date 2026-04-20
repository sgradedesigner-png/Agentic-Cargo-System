import type { PermissionKey, SessionClaims, UserRole } from "@cargo-ai/contracts";
import { rolePermissions } from "@cargo-ai/domain";
import { AuthenticationError, requireSession } from "../auth/session";

export class AuthorizationError extends Error {
  constructor(message = "Not authorized") {
    super(message);
    this.name = "AuthorizationError";
  }
}

export function hasPermission(role: UserRole, permission: PermissionKey): boolean {
  return rolePermissions[role].includes(permission);
}

export function assertPermission(session: SessionClaims, permission: PermissionKey) {
  if (!hasPermission(session.role, permission)) {
    throw new AuthorizationError(`Missing permission: ${permission}`);
  }
}

export async function requirePermission(permission: PermissionKey) {
  const session = await requireSession();
  assertPermission(session, permission);
  return session;
}

export function assertAdminRole(session: SessionClaims) {
  if (session.role !== "ops_admin" && session.role !== "super_admin") {
    throw new AuthorizationError("Admin access required");
  }
}

export async function requireAdminSession() {
  const session = await requireSession().catch((error) => {
    if (error instanceof AuthenticationError) {
      throw error;
    }

    throw new AuthorizationError("Invalid session");
  });

  assertAdminRole(session);
  return session;
}

