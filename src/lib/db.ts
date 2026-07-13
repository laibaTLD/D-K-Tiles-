import { Pool, type QueryResultRow } from "pg";

let pool: Pool | null = null;
const NO_DB = process.env.NO_DB === 'true';

function getPool(): Pool {
  if (pool) return pool;
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    if (NO_DB) {
      // In NO_DB mode, we don't require a connection string
      // and will short-circuit queries to return empty results.
      // We still return a dummy pool reference by leaving `pool` as null
      // and guarding in `query()`.
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore - returning null is handled by callers in this module
      return null;
    }
    throw new Error("DATABASE_URL is not set");
  }
  pool = new Pool({
    connectionString,
    max: 3,
    // Increased timeout for slower connections
    connectionTimeoutMillis: 30000,
    idleTimeoutMillis: 60000,
    query_timeout: 45000,
    // Allow toggling SSL for managed Postgres providers
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
  });
  return pool;
}

export async function query<T extends QueryResultRow = QueryResultRow>(sql: string, params: unknown[] = []) {
  if (NO_DB) {
    // Skip DB access entirely in NO_DB mode
    return [] as T[];
  }
  const poolInstance = getPool();
  // If NO_DB && no DATABASE_URL, getPool returns null; guard anyway
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  if (!poolInstance) {
    return [] as T[];
  }
  let client;
  try {
    client = await poolInstance.connect();
  } catch (connectErr) {
    console.error('[DB] Failed to connect:', connectErr);
    throw new Error('Database connection failed. Please check your DATABASE_URL.');
  }
  try {
    const result = await client.query<T>(sql, params);
    return result.rows as T[];
  } finally {
    client.release();
  }
}

export async function queryOne<T extends QueryResultRow = QueryResultRow>(sql: string, params: unknown[] = []) {
  const rows = await query<T>(sql, params);
  return rows[0] ?? null;
}


