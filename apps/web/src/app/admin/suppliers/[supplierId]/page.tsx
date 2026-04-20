import Link from "next/link";
import { notFound } from "next/navigation";
import { getSupplierAdminDetail } from "@/server/suppliers/repository";

type SupplierDetailPageProps = {
  params: Promise<{ supplierId: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function readSearchParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function formatTimestamp(value: string | null) {
  if (!value) {
    return "Not yet";
  }

  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

function Banner(props: { tone: "success" | "error"; message: string }) {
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

export default async function SupplierDetailPage({ params, searchParams }: SupplierDetailPageProps) {
  const { supplierId } = await params;
  const resolvedSearchParams = (await searchParams) ?? {};
  const message = readSearchParam(resolvedSearchParams.message);
  const error = readSearchParam(resolvedSearchParams.error);

  let detail;

  try {
    detail = await getSupplierAdminDetail(supplierId);
  } catch (loadFailure) {
    const loadError =
      loadFailure instanceof Error ? loadFailure.message : "Failed to load supplier review details";

    return (
      <main style={{ padding: 32, maxWidth: 960, margin: "0 auto" }}>
        <Link href="/admin/suppliers" style={{ color: "#1d5c4f", textDecoration: "none" }}>
          Back to supplier console
        </Link>
        <h1 style={{ fontSize: 34, marginBottom: 12 }}>Supplier Review Unavailable</h1>
        <Banner tone="error" message={loadError} />
      </main>
    );
  }

  if (!detail) {
    notFound();
  }

  return (
    <main style={{ padding: 32, maxWidth: 1080, margin: "0 auto" }}>
      <Link href="/admin/suppliers" style={{ color: "#1d5c4f", textDecoration: "none" }}>
        Back to supplier console
      </Link>
      <h1 style={{ fontSize: 34, marginBottom: 10 }}>{detail.supplier.public_name}</h1>
      <p style={{ lineHeight: 1.7, maxWidth: 760 }}>
        Review the submitted supplier profile, verify invite-only launch criteria, then approve or hold activation.
      </p>

      {message ? <Banner tone="success" message={message} /> : null}
      {error ? <Banner tone="error" message={error} /> : null}

      <section
        style={{
          display: "grid",
          gap: 12,
          padding: 20,
          marginBottom: 24,
          borderRadius: 18,
          border: "1px solid #ddd6c8",
          background: "#fff"
        }}
      >
        <h2 style={{ margin: 0 }}>Supplier Snapshot</h2>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", color: "#3d392f" }}>
          <span>Legal name: {detail.supplier.legal_name}</span>
          <span>Onboarding: {detail.supplier.onboarding_status}</span>
          <span>Verification: {detail.supplier.verification_status}</span>
          <span>Verified badge: {detail.supplier.verified_badge ? "yes" : "no"}</span>
          <span>Launched: {formatTimestamp(detail.supplier.launched_at)}</span>
        </div>
        <div style={{ display: "grid", gap: 6 }}>
          <span>Support email: {detail.supplier.support_email ?? "Not provided"}</span>
          <span>Support phone: {detail.supplier.support_phone ?? "Not provided"}</span>
          <span>Registration number: {detail.supplier.registration_number ?? "Not provided"}</span>
          <span>Description: {detail.supplier.description ?? "Not provided"}</span>
        </div>
      </section>

      <section
        style={{
          padding: 20,
          marginBottom: 24,
          borderRadius: 18,
          border: "1px solid #ddd6c8",
          background: "#fff"
        }}
      >
        <h2 style={{ marginTop: 0 }}>Service Lanes</h2>
        {detail.serviceLanes.length ? (
          <div style={{ display: "grid", gap: 12 }}>
            {detail.serviceLanes.map((lane) => (
              <div
                key={lane.id}
                style={{
                  display: "flex",
                  gap: 16,
                  flexWrap: "wrap",
                  padding: 14,
                  borderRadius: 12,
                  background: "#faf7f2",
                  border: "1px solid #ece4d7"
                }}
              >
                <span>
                  {lane.origin_country} to {lane.destination_country}
                </span>
                <span>Mode: {lane.transport_mode}</span>
                <span>Service: {lane.service_type}</span>
                <span>
                  ETA: {lane.eta_min_days}-{lane.eta_max_days} days
                </span>
                <span>Active lane: {lane.is_active ? "yes" : "no"}</span>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ marginBottom: 0 }}>No service lanes are attached to this supplier yet.</p>
        )}
      </section>

      <section
        style={{
          padding: 20,
          marginBottom: 24,
          borderRadius: 18,
          border: "1px solid #ddd6c8",
          background: "#fff"
        }}
      >
        <h2 style={{ marginTop: 0 }}>Verification Checklist</h2>
        <div style={{ display: "grid", gap: 14 }}>
          {detail.verifications.map((verification) => (
            <form
              key={verification.id}
              action={`/api/admin/suppliers/${detail.supplier.id}/verification`}
              method="post"
              style={{
                display: "grid",
                gap: 12,
                padding: 16,
                borderRadius: 14,
                background: "#faf7f2",
                border: "1px solid #ece4d7"
              }}
            >
              <input type="hidden" name="verificationId" value={verification.id} />
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                <strong>{verification.check_type}</strong>
                <span>Reviewed: {formatTimestamp(verification.reviewed_at)}</span>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <label style={{ display: "grid", gap: 6, minWidth: 180 }}>
                  <span>Status</span>
                  <select
                    name="status"
                    defaultValue={verification.status}
                    style={{ padding: 10, borderRadius: 10, border: "1px solid #b6ac9e" }}
                  >
                    <option value="pending">pending</option>
                    <option value="passed">passed</option>
                    <option value="failed">failed</option>
                  </select>
                </label>
                <label style={{ display: "grid", gap: 6, flex: "1 1 320px" }}>
                  <span>Notes</span>
                  <textarea
                    name="notes"
                    rows={3}
                    defaultValue={verification.notes ?? ""}
                    style={{ padding: 10, borderRadius: 10, border: "1px solid #b6ac9e", resize: "vertical" }}
                  />
                </label>
              </div>
              <div>
                <button
                  type="submit"
                  style={{
                    padding: "10px 16px",
                    borderRadius: 999,
                    border: "none",
                    background: "#1d5c4f",
                    color: "#fff",
                    cursor: "pointer"
                  }}
                >
                  Save verification
                </button>
              </div>
            </form>
          ))}
        </div>
      </section>

      <section
        style={{
          padding: 20,
          marginBottom: 24,
          borderRadius: 18,
          border: "1px solid #ddd6c8",
          background: "#fff"
        }}
      >
        <h2 style={{ marginTop: 0 }}>Ops Decisions</h2>
        <p style={{ lineHeight: 1.6 }}>
          Approval marks the supplier as verified. Activation should only happen once the carrier is ready for live buyer traffic.
        </p>
        <form action={`/api/admin/suppliers/${detail.supplier.id}/decision`} method="post" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button
            type="submit"
            name="decision"
            value="approve"
            style={{
              padding: "10px 16px",
              borderRadius: 999,
              border: "none",
              background: "#1d5c4f",
              color: "#fff",
              cursor: "pointer"
            }}
          >
            Approve
          </button>
          <button
            type="submit"
            name="decision"
            value="activate"
            style={{
              padding: "10px 16px",
              borderRadius: 999,
              border: "1px solid #1d5c4f",
              background: "#fff",
              color: "#1d5c4f",
              cursor: "pointer"
            }}
          >
            Activate
          </button>
          <button
            type="submit"
            name="decision"
            value="suspend"
            style={{
              padding: "10px 16px",
              borderRadius: 999,
              border: "1px solid #985e1e",
              background: "#fff7eb",
              color: "#7b4c15",
              cursor: "pointer"
            }}
          >
            Suspend
          </button>
          <button
            type="submit"
            name="decision"
            value="reject"
            style={{
              padding: "10px 16px",
              borderRadius: 999,
              border: "1px solid #a64f4f",
              background: "#fff2f2",
              color: "#8a2f2f",
              cursor: "pointer"
            }}
          >
            Reject
          </button>
        </form>
      </section>

      <section
        style={{
          padding: 20,
          borderRadius: 18,
          border: "1px solid #ddd6c8",
          background: "#fff"
        }}
      >
        <h2 style={{ marginTop: 0 }}>Invitation History</h2>
        {detail.invitations.length ? (
          <div style={{ display: "grid", gap: 12 }}>
            {detail.invitations.map((invitation) => (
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
          <p style={{ marginBottom: 0 }}>No invitations are linked to this supplier.</p>
        )}
      </section>
    </main>
  );
}
