const devAccounts = [
  { email: "admin@cargoai.local", role: "super_admin" },
  { email: "ops@cargoai.local", role: "ops_admin" },
  { email: "supplier@cargoai.local", role: "supplier_user" },
  { email: "buyer@cargoai.local", role: "buyer" }
];

type LoginPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function readSearchParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const resolvedSearchParams = (await searchParams) ?? {};
  const message = readSearchParam(resolvedSearchParams.message);

  return (
    <main style={{ padding: 32, maxWidth: 720, margin: "0 auto" }}>
      <h1 style={{ fontSize: 36, marginBottom: 12 }}>Cargo AI Login</h1>
      <p style={{ lineHeight: 1.7 }}>
        This is the Sprint-01 authentication baseline. It uses a signed cookie
        session and supports database-backed user lookup with a development
        bootstrap fallback.
      </p>

      {message ? (
        <div
          style={{
            marginBottom: 16,
            padding: 14,
            borderRadius: 12,
            border: "1px solid #7ea59d",
            background: "#edf7f4",
            color: "#17443b"
          }}
        >
          {message}
        </div>
      ) : null}

      <form
        action="/api/auth/login"
        method="post"
        style={{
          display: "grid",
          gap: 12,
          padding: 20,
          background: "#fff",
          borderRadius: 16,
          border: "1px solid #ddd6c8"
        }}
      >
        <label style={{ display: "grid", gap: 8 }}>
          <span>Email</span>
          <input
            type="email"
            name="email"
            required
            placeholder="admin@cargoai.local"
            style={{ padding: 12, borderRadius: 10, border: "1px solid #b6ac9e" }}
          />
        </label>

        <button
          type="submit"
          style={{
            padding: "12px 16px",
            borderRadius: 999,
            border: "none",
            background: "#1d5c4f",
            color: "#fff",
            cursor: "pointer"
          }}
        >
          Sign In
        </button>
      </form>

      <section style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: 22 }}>Development Accounts</h2>
        <ul style={{ lineHeight: 1.8 }}>
          {devAccounts.map((account) => (
            <li key={account.email}>
              <code>{account.email}</code> - {account.role}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
