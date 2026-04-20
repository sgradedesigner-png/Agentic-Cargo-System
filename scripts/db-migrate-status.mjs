import { readdir } from "node:fs/promises";
import path from "node:path";
import { Client } from "pg";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error("Missing DATABASE_URL");
  process.exit(1);
}

const schemaDir = path.resolve("packages/db/schema");

async function run() {
  const files = (await readdir(schemaDir)).filter((file) => file.endsWith(".sql")).sort();
  const client = new Client({ connectionString: databaseUrl });
  await client.connect();

  try {
    await client.query(`
      create table if not exists schema_migrations (
        version text primary key,
        applied_at timestamptz not null default now()
      );
    `);

    const result = await client.query("select version, applied_at from schema_migrations order by version asc");
    const applied = new Map(result.rows.map((row) => [row.version, row.applied_at]));

    for (const file of files) {
      const status = applied.has(file) ? "applied" : "pending";
      const at = applied.get(file);
      console.info(`${status.padEnd(8)} ${file}${at ? ` (${at.toISOString()})` : ""}`);
    }
  } finally {
    await client.end();
  }
}

run().catch((error) => {
  console.error("Migration status failed");
  console.error(error);
  process.exit(1);
});
