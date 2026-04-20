export type DatabaseConnectionInfo = {
  url: string;
};

export function getDatabaseConnectionInfo(): DatabaseConnectionInfo {
  return {
    url: process.env.DATABASE_URL ?? "postgres://postgres:postgres@localhost:5432/cargo_ai"
  };
}

