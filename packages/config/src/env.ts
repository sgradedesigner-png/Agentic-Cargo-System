export type AppEnv = {
  nodeEnv: string;
  appName: string;
  appUrl: string;
  databaseUrl: string;
  authSecret: string;
};

function requireEnv(key: string, fallback?: string): string {
  const value = process.env[key] ?? fallback;

  if (!value) {
    throw new Error(`Missing required env var: ${key}`);
  }

  return value;
}

export function readEnv(): AppEnv {
  return {
    nodeEnv: process.env.NODE_ENV ?? "development",
    appName: requireEnv("APP_NAME", "CargoAI"),
    appUrl: requireEnv("APP_URL", "http://localhost:3000"),
    databaseUrl: requireEnv("DATABASE_URL"),
    authSecret: requireEnv("AUTH_SECRET")
  };
}

