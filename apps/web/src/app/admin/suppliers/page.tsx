import Link from "next/link";
import type { AdminSupplierOverview } from "@/server/suppliers/repository";
import { getAdminSupplierOverview } from "@/server/suppliers/repository";

type SuppliersPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function readSearchParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function formatTimestamp(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

function StatusBanner(props: { tone: "success" | "error"; message: string }) {
  return (
    <div
      style={{
        marginBottom: 16,
        padding: 14,
        borderRadius: 12,
        border: props.tone === "success" ? "1px solid #7ea59d" : "1px solid #c67a7a",
        background: props.tone === "success" ? "#edf7f4" : "#fff2f2",
        color: props.tone === "success" ? "#17443b" : "#7a2323"
      }}
    >
      {props.message}
    </div>
  );
}

export default async function AdminSuppliersPage({ searchParams }: SuppliersPageProps) {
  const resolvedSearchParams = (await searchParams) ?? {};
  const message = readSearchParam(resolvedSearchParams.message);
  const error = readSearchParam(resolvedSearchParams.error);
  const inviteUrl = readSearchParam(resolvedSearchParams.inviteUrl);
  const invitedEmail = readSearchParam(resolvedSearchParams.invited);

  let overview: AdminSupplierOverview | null = null;
  let loadError = "";

  try {
    overview = await getAdminSupplierOverview();
  } catch (loadFailure) {
    loadError = loadFailure instanceof Error ? loadFailure.message : "Failed to load supplier console data";
  }

  return (
    <main style={{ padding: 32, maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
        <div>
          <Link href="/admin" style={{ color: "#1d5c4f", textDecoration: "none" }}>
            Back to admin
          </Link>
          <h1 style={{ fontSize: 34, marginBottom: 10 }}>Supplier Console</h1>
          <p style={{ lineHeight: 1.7, maxWidth: 760 }}>
            This console governs the invite-only supplier rollout. Ops can issue supplier invitations,
            review submitted onboarding data, mark verification checks, and activate only approved carriers.
          </p>
        </div>
        <div
          style={{
            minWidth: 240,
            padding: 16,
            borderRadius: 16,
            border: "1px solid #ddd6c8",
            background: "#fff"
          }}
        >
          <div style={{ fontSize: 14, color: "#5e574d" }}>MVP Rule</div>
          <strong>Invite-only, 5-10 verified suppliers</strong>
        </div>
      </div>

      {message ? <StatusBanner tone="success" message={message} /> : null}
      {error ? <StatusBanner tone="error" message={error} /> : null}
      {inviteUrl ? (
        <div
          style={{
            marginBottom: 20,
            padding: 16,
            borderRadius: 14,
            background: "#fff",
            border: "1px solid #ddd6c8"
          }}
        >
          <div style={{ fontWeight: 600, marginBottom: 8 }}>Latest invite link</div>
          <p style={{ marginTop: 0, lineHeight: 1.6 }}>
            Share this onboarding URL with <strong>{invitedEmail || "the supplier"}</strong>.
          </p>
          <code
            style={{
              display: "block",
              overflowWrap: "anywhere",
              padding: 12,
              borderRadius: 10,
              background: "#f7f2ea"
            }}
          >
            {inviteUrl}
          </code>
        </div>
      ) : null}

      {loadError ? (
        <StatusBanner
          tone="error"
          message={`Database is not ready for supplier operations yet: ${loadError}. Run migrations before using this console.`}
        />
      ) : null}

      {!loadError ? (
        <section
          style={{
            display: "grid",
            gap: 16,
            padding: 20,
            marginBottom: 24,
            borderRadius: 18,
            border: "1px solid #ddd6c8",
            background: "#fff"
          }}
        >
          <div>
            <h2 style={{ marginBottom: 8 }}>Issue Supplier Invitation</h2>
            <p style={{ marginTop: 0, lineHeight: 1.6 }}>
              Each new invite revokes any older outstanding invite for the same email so only the latest onboarding link stays valid.
            </p>
          </div>
          <form action="/api/admin/supplier-invitations" method="post" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <input
              type="email"
              name="email"
              required
              placeholder="ops@supplier.mn"
              style={{
                flex: "1 1 320px",
                padding: 12,
                borderRadius: 12,
                border: "1px solid #b6ac9e"
              }}
            />
            <button
              type="submit"
              style={{
                padding: "12px 18px",
                borderRadius: 999,
                border: "none",
                background: "#1d5c4f",
                color: "#fff",
                cursor: "pointer"
              }}
            >
              Send Invite
            </button>
          </form>
        </section>
      ) : null}

      <div style={{ display: "grid", gap: 24 }}>
        <section
          style={{
            padding: 20,
            borderRadius: 18,
            border: "1px solid #ddd6c8",
            background: "#fff"
          }}
        >
          <h2 style={{ marginTop: 0 }}>Recent Invitations</h2>
          {overview?.invitations.length ? (
            <div style={{ display: "grid", gap: 12 }}>
              {overview.invitations.map((invitation) => (
                <div
                  key={invitation.id}
                  style={{
                    display: "grid",
                    gap: 4,
                    padding: 14,
                    borderRadius: 12,
                    background: "#faf7f2",
                    border: "1px solid #ece4d7"
                  }}
                >
                  <strong>{invitation.email}</strong>
                  <span>Status: {invitation.status}</span>
                  <span>Created: {formatTimestamp(invitation.created_at)}</span>
                  <span>Expires: {formatTimestamp(invitation.expires_at)}</span>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ marginBottom: 0 }}>No supplier invitations have been sent yet.</p>
          )}
        </section>

        <section
          style={{
            padding: 20,
            borderRadius: 18,
            border: "1px solid #ddd6c8",
            background: "#fff"
          }}
        >
          <h2 style={{ marginTop: 0 }}>Supplier Pipeline</h2>
          {overview?.suppliers.length ? (
            <div style={{ display: "grid", gap: 12 }}>
              {overview.suppliers.map((supplier) => (
                <div
                  key={supplier.id}
                  style={{
                    display: "grid",
                    gap: 8,
                    padding: 16,
                    borderRadius: 14,
                    background: "#faf7f2",
                    border: "1px solid #ece4d7"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                    <div>
                      <strong>{supplier.public_name}</strong>
                      <div style={{ color: "#5e574d" }}>{supplier.legal_name}</div>
                    </div>
                    <Link href={`/admin/suppliers/${supplier.id}`} style={{ color: "#1d5c4f", fontWeight: 600 }}>
                      Review details
                    </Link>
                  </div>
                  <div style={{ display: "flex", gap: 16, flexWrap: "wrap", color: "#3d392f" }}>
                    <span>Onboarding: {supplier.onboarding_status}</span>
                    <span>Verification: {supplier.verification_status}</span>
                    <span>Pending checks: {supplier.pending_verification_count}</span>
                    <span>Lanes: {supplier.service_lane_count}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ marginBottom: 0 }}>No suppliers have submitted onboarding yet.</p>
          )}
        </section>
      </div>
    </main>
  );
}
