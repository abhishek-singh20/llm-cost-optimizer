import { setDefaultResultOrder } from "node:dns";
import postgres, { type Sql } from "postgres";


setDefaultResultOrder("ipv4first");


declare global {
  var __dbConnection: Sql | undefined;
  var __dbSchemaPromise: Promise<void> | undefined;
}

export interface Lead {
  id: number;
  name: string;
  email: string;
  consent: 0 | 1;
  created_at: string;
}

export interface Report {
  id: string;
  snapshot: string;
  created_at: string;
}

export function getDb(): Sql {
  if (globalThis.__dbConnection) {
    return globalThis.__dbConnection;
  }

  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is not configured");
  }

  const sql = postgres(connectionString, {
    ssl: "require",
    max: 1,
    idle_timeout: 20,
    connect_timeout: 10,
  });

  globalThis.__dbConnection = sql;
  return sql;
}

async function ensureSchema(): Promise<void> {
  if (!globalThis.__dbSchemaPromise) {
    const sql = getDb();

    globalThis.__dbSchemaPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS leads (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          consent SMALLINT NOT NULL CHECK (consent IN (0, 1)),
          created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `;

      await sql`
        CREATE INDEX IF NOT EXISTS idx_leads_email_created_at
        ON leads (email, created_at)
      `;

      await sql`
        CREATE UNIQUE INDEX IF NOT EXISTS idx_leads_email_unique
        ON leads (LOWER(email))
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS reports (
          id TEXT PRIMARY KEY,
          snapshot TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `;
    })().catch((error: unknown) => {
      globalThis.__dbSchemaPromise = undefined;
      throw error;
    });
  }

  await globalThis.__dbSchemaPromise;
}

export async function closeDb(): Promise<void> {
  if (globalThis.__dbConnection) {
    await globalThis.__dbConnection.end();
    globalThis.__dbConnection = undefined;
    globalThis.__dbSchemaPromise = undefined;
  }
}

export async function insertLead(
  name: string,
  email: string,
  consent: 0 | 1
): Promise<Lead> {
  await ensureSchema();
  const sql = getDb();

  const [row] = await sql<Lead[]>`
    INSERT INTO leads (name, email, consent)
    VALUES (${name}, ${email}, ${consent})
    RETURNING id, name, email, consent, created_at::text AS created_at
  `;

  return row;
}

export async function getAllLeads(): Promise<Lead[]> {
  await ensureSchema();
  const sql = getDb();

  return sql<Lead[]>`
    SELECT id, name, email, consent, created_at::text AS created_at
    FROM leads
    ORDER BY created_at DESC
  `;
}

export async function getLeadByEmail(
  email: string
): Promise<Lead | undefined> {
  await ensureSchema();
  const sql = getDb();

  const [row] = await sql<Lead[]>`
    SELECT id, name, email, consent, created_at::text AS created_at
    FROM leads
    WHERE LOWER(email) = LOWER(${email})
    LIMIT 1
  `;

  return row;
}

export async function insertReport(
  id: string,
  snapshot: string
): Promise<Report> {
  await ensureSchema();
  const sql = getDb();

  const [row] = await sql<Report[]>`
    INSERT INTO reports (id, snapshot)
    VALUES (${id}, ${snapshot})
    RETURNING id, snapshot, created_at::text AS created_at
  `;

  return row;
}

export async function getReportById(
  id: string
): Promise<Report | undefined> {
  await ensureSchema();
  const sql = getDb();

  const [row] = await sql<Report[]>`
    SELECT id, snapshot, created_at::text AS created_at
    FROM reports
    WHERE id = ${id}
    LIMIT 1
  `;

  return row;
}
