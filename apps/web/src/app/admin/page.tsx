import Link from "next/link";
import { requireAdminSession } from "@/server/rbac/authorize";

export default async function AdminPage() {
  const session = await requireAdminSession();

  return (
    <main style={{ padding: 32, maxWidth: 960, margin: "0 auto" }}>
      <h1 style={{ fontSize: 32, marginBottom: 12 }}>Admin Shell</h1>
      <p style={{ lineHeight: 1.7 }}>
        The admin shell is now wired with authenticated session enforcement and
        the first invite-only supplier governance workflow. Supplier operations
        can start with invitations, onboarding review, and verification
        decisions before broader marketplace features are added.
      </p>
      <div
        style={{
          marginTop: 20,
          padding: 16,
          background: "#fff",
          border: "1px solid #ddd6c8",
          borderRadius: 14
        }}
      >
        <p style={{ marginTop: 0 }}>
          Signed in as <strong>{session.email}</strong> ({session.role})
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
          <Link
            href="/admin/suppliers"
            style={{
              padding: "10px 14px",
              borderRadius: 999,
              border: "1px solid #1d5c4f",
              background: "#1d5c4f",
              color: "#fff",
              textDecoration: "none"
            }}
          >
            Open Supplier Console
          </Link>
        </div>
        <form action="/api/auth/logout" method="post">
          <button
            type="submit"
            style={{
              padding: "10px 14px",
              borderRadius: 999,
              border: "1px solid #444",
              background: "#fff",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        </form>
      </div>
    </main>
  );
}
