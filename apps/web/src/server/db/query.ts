import { Pool, type PoolClient, type QueryResult, type QueryResultRow } from "pg";
import { getDatabaseConnectionInfo } from "./client";

let pool: Pool | null = null;

export type Queryable = Pick<Pool, "query"> | Pick<PoolClient, "query">;

function getPool() {
  if (!pool) {
    const connection = getDatabaseConnectionInfo();
    pool = new Pool({
      connectionString: connection.url
    });
  }

  return pool;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = []
): Promise<QueryResult<T>> {
  return getPool().query<T>(text, params);
}

export async function withTransaction<T>(callback: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await getPool().connect();

  try {
    await client.query("begin");
    const result = await callback(client);
    await client.query("commit");
    return result;
  } catch (error) {
    await client.query("rollback");
    throw error;
  } finally {
    client.release();
  }
}
