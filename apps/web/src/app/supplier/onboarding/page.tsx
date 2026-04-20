import Link from "next/link";
import { getInvitationByToken } from "@/server/suppliers/repository";

type SupplierOnboardingPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function readSearchParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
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

function formatTimestamp(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

export default async function SupplierOnboardingPage({ searchParams }: SupplierOnboardingPageProps) {
  const resolvedSearchParams = (await searchParams) ?? {};
  const token = readSearchParam(resolvedSearchParams.token);
  const error = readSearchParam(resolvedSearchParams.error);

  if (!token) {
    return (
      <main style={{ padding: 32, maxWidth: 760, margin: "0 auto" }}>
        <h1 style={{ fontSize: 34, marginBottom: 12 }}>Supplier Onboarding</h1>
        <Banner tone="error" message="Missing invite token. Open the onboarding link exactly as it was shared with you." />
      </main>
    );
  }

  let invitation;

  try {
    invitation = await getInvitationByToken(token);
  } catch (loadFailure) {
    const message =
      loadFailure instanceof Error ? loadFailure.message : "Failed to load invitation details";

    return (
      <main style={{ padding: 32, maxWidth: 760, margin: "0 auto" }}>
        <h1 style={{ fontSize: 34, marginBottom: 12 }}>Supplier Onboarding</h1>
        <Banner tone="error" message={message} />
      </main>
    );
  }

  if (!invitation) {
    return (
      <main style={{ padding: 32, maxWidth: 760, margin: "0 auto" }}>
        <h1 style={{ fontSize: 34, marginBottom: 12 }}>Supplier Onboarding</h1>
        <Banner tone="error" message="This invite is invalid, expired, or has already been used." />
      </main>
    );
  }

  return (
    <main style={{ padding: 32, maxWidth: 860, margin: "0 auto" }}>
      <div style={{ marginBottom: 16 }}>
        <Link href="/login" style={{ color: "#1d5c4f", textDecoration: "none" }}>
          Back to login
        </Link>
      </div>

      <h1 style={{ fontSize: 34, marginBottom: 10 }}>Supplier Onboarding</h1>
      <p style={{ lineHeight: 1.7, maxWidth: 760 }}>
        You have been invited to join Cargo AI&apos;s curated supplier network for the China to Mongolia and Korea to Mongolia B2C launch.
        Submit your company profile and the lanes you actively support. The ops team will review your verification checklist before activation.
      </p>

      {error ? <Banner tone="error" message={error} /> : null}

      <section
        style={{
          padding: 18,
          marginBottom: 20,
          borderRadius: 16,
          border: "1px solid #ddd6c8",
          background: "#fff"
        }}
      >
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", color: "#3d392f" }}>
          <span>Invited email: {invitation.email}</span>
          <span>Invite expires: {formatTimestamp(invitation.expiresAt)}</span>
        </div>
      </section>

      <form
        action="/api/supplier-onboarding/complete"
        method="post"
        style={{
          display: "grid",
          gap: 18,
          padding: 22,
          borderRadius: 18,
          border: "1px solid #ddd6c8",
          background: "#fff"
        }}
      >
        <input type="hidden" name="token" value={token} />

        <div style={{ display: "grid", gap: 14 }}>
          <h2 style={{ margin: 0 }}>Company Profile</h2>
          <div style={{ display: "grid", gap: 12 }}>
            <label style={{ display: "grid", gap: 6 }}>
              <span>Legal company name</span>
              <input
                type="text"
                name="legalName"
                required
                placeholder="Example Logistics LLC"
                style={{ padding: 12, borderRadius: 10, border: "1px solid #b6ac9e" }}
              />
            </label>
            <label style={{ display: "grid", gap: 6 }}>
              <span>Public brand name</span>
              <input
                type="text"
                name="publicName"
                required
                placeholder="Example Cargo"
                style={{ padding: 12, borderRadius: 10, border: "1px solid #b6ac9e" }}
              />
            </label>
            <label style={{ display: "grid", gap: 6 }}>
              <span>Registration number</span>
              <input
                type="text"
                name="registrationNumber"
                placeholder="Optional"
                style={{ padding: 12, borderRadius: 10, border: "1px solid #b6ac9e" }}
              />
            </label>
            <label style={{ display: "grid", gap: 6 }}>
              <span>Support email</span>
              <input
                type="email"
                name="supportEmail"
                required
                defaultValue={invitation.email}
                style={{ padding: 12, borderRadius: 10, border: "1px solid #b6ac9e" }}
              />
            </label>
            <label style={{ display: "grid", gap: 6 }}>
              <span>Support phone</span>
              <input
                type="text"
                name="supportPhone"
                placeholder="+976 ..."
                style={{ padding: 12, borderRadius: 10, border: "1px solid #b6ac9e" }}
              />
            </label>
            <label style={{ display: "grid", gap: 6 }}>
              <span>Short description</span>
              <textarea
                name="description"
                rows={4}
                placeholder="What makes your cross-border cargo operation reliable for B2C shipments?"
                style={{ padding: 12, borderRadius: 10, border: "1px solid #b6ac9e", resize: "vertical" }}
              />
            </label>
          </div>
        </div>

        <div style={{ display: "grid", gap: 14 }}>
          <h2 style={{ margin: 0 }}>Service Lanes</h2>
          <p style={{ margin: 0, lineHeight: 1.6 }}>
            Select at least one active lane. Mixed mode is recommended if you operate both air and surface movements under one offer.
          </p>

          {[
            {
              code: "CN",
              title: "China to Mongolia"
            },
            {
              code: "KR",
              title: "Korea to Mongolia"
            }
          ].map((lane) => (
            <section
              key={lane.code}
              style={{
                display: "grid",
                gap: 12,
                padding: 16,
                borderRadius: 14,
                background: "#faf7f2",
                border: "1px solid #ece4d7"
              }}
            >
              <label style={{ display: "flex", gap: 10, alignItems: "center", fontWeight: 600 }}>
                <input type="checkbox" name={`lane_${lane.code}`} />
                {lane.title}
              </label>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <label style={{ display: "grid", gap: 6, minWidth: 180 }}>
                  <span>Transport mode</span>
                  <select
                    name={`${lane.code}_transportMode`}
                    defaultValue="mixed"
                    style={{ padding: 10, borderRadius: 10, border: "1px solid #b6ac9e" }}
                  >
                    <option value="mixed">mixed</option>
                    <option value="air">air</option>
                    <option value="surface">surface</option>
                  </select>
                </label>
                <label style={{ display: "grid", gap: 6, minWidth: 140 }}>
                  <span>ETA min days</span>
                  <input
                    type="number"
                    name={`${lane.code}_etaMinDays`}
                    min={1}
                    defaultValue={lane.code === "CN" ? 3 : 5}
                    style={{ padding: 10, borderRadius: 10, border: "1px solid #b6ac9e" }}
                  />
                </label>
                <label style={{ display: "grid", gap: 6, minWidth: 140 }}>
                  <span>ETA max days</span>
                  <input
                    type="number"
                    name={`${lane.code}_etaMaxDays`}
                    min={1}
                    defaultValue={lane.code === "CN" ? 7 : 9}
                    style={{ padding: 10, borderRadius: 10, border: "1px solid #b6ac9e" }}
                  />
                </label>
              </div>
            </section>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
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
            Submit supplier profile
          </button>
          <span style={{ color: "#5e574d" }}>After submission, ops will verify documents and lane readiness before activation.</span>
        </div>
      </form>
    </main>
  );
}
