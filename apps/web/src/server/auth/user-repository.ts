import type { SessionClaims, UserRole } from "@cargo-ai/contracts";
import { query } from "@/server/db/query";

type UserRow = {
  id: string;
  email: string;
  role: UserRole;
  status: string;
};

export async function findUserByEmail(email: string): Promise<SessionClaims | null> {
  try {
    const result = await query<UserRow>(
      `
        select id, email, role, status
        from users
        where lower(email) = lower($1)
        limit 1
      `,
      [email]
    );

    const user = result.rows[0];

    if (!user || user.status !== "active") {
      return null;
    }

    return {
      userId: user.id,
      email: user.email,
      role: user.role
    };
  } catch (error) {
    console.warn("DB user lookup failed, falling back to dev auth", error);
    return null;
  }
}

