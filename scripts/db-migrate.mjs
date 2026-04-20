import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { Client } from "pg";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error("Missing DATABASE_URL");
  process.exit(1);
}

const schemaDir = path.resolve("packages/db/schema");

async function ensureMigrationsTable(client) {
  await client.query(`
    create table if not exists schema_migrations (
      version text primary key,
      applied_at timestamptz not null default now()
    );
  `);
}

async function appliedVersions(client) {
  const result = await client.query("select version from schema_migrations");
  return new Set(result.rows.map((row) => row.version));
}

async function sqlFiles() {
  const files = await readdir(schemaDir);
  return files.filter((file) => file.endsWith(".sql")).sort();
}

async function run() {
  const client = new Client({ connectionString: databaseUrl });
  await client.connect();

  try {
    await ensureMigrationsTable(client);
    const applied = await appliedVersions(client);
    const files = await sqlFiles();

    for (const file of files) {
      if (applied.has(file)) {
        continue;
      }

      const fullPath = path.join(schemaDir, file);
      const sql = await readFile(fullPath, "utf8");

      console.info(`Applying migration ${file}`);

      await client.query("begin");
      try {
        await client.query(sql);
        await client.query("insert into schema_migrations (version) values ($1)", [file]);
        await client.query("commit");
      } catch (error) {
        await client.query("rollback");
        throw error;
      }
    }

    console.info("Database migrations complete");
  } finally {
    await client.end();
  }
}

run().catch((error) => {
  console.error("Migration failed");
  console.error(error);
  process.exit(1);
});
