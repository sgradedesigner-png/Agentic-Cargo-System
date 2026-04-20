import type { SessionClaims } from "@cargo-ai/contracts";

const devUsers: SessionClaims[] = [
  {
    userId: "dev-super-admin",
    email: "admin@cargoai.local",
    role: "super_admin"
  },
  {
    userId: "dev-ops-admin",
    email: "ops@cargoai.local",
    role: "ops_admin"
  },
  {
    userId: "dev-supplier",
    email: "supplier@cargoai.local",
    role: "supplier_user"
  },
  {
    userId: "dev-buyer",
    email: "buyer@cargoai.local",
    role: "buyer"
  }
];

export function getDevUserByEmail(email: string) {
  if (process.env.DEV_AUTH_ENABLED !== "true") {
    return null;
  }

  return devUsers.find((user) => user.email === email) ?? null;
}

