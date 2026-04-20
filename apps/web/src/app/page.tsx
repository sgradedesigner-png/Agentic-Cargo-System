export default function HomePage() {
  return (
    <main style={{ padding: 32, maxWidth: 960, margin: "0 auto" }}>
      <h1 style={{ fontSize: 40, marginBottom: 12 }}>Cargo AI</h1>
      <p style={{ fontSize: 18, lineHeight: 1.6, marginTop: 0 }}>
        Sprint 01 foundation scaffold is in place. The next implementation slice
        is supplier invite-only onboarding, auth wiring, and the initial admin
        shell.
      </p>
      <ul style={{ lineHeight: 1.8 }}>
        <li>China -&gt; Mongolia B2C cargo</li>
        <li>South Korea -&gt; Mongolia B2C cargo</li>
        <li>No platform payments in MVP</li>
        <li>Invite-only supplier onboarding</li>
      </ul>
    </main>
  );
}

