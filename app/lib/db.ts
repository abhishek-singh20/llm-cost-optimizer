import Database from "better-sqlite3";
import { join } from "path";
import { existsSync, mkdirSync } from "fs";

const DATABASE_PATH = join(process.cwd(), "data", "leads.db");

// Global symbol for the singleton connection so it survives Next.js hot reloads.
declare global {
  var __dbConnection: Database.Database | undefined;
}

// Reusable connection for development hot-reload scenarios.
let dbInstance: Database.Database | null = null;

/**
 * Ensures the data directory exists in the project root.
 */
function ensureDataDirectory(): void {
  const dataDir = join(process.cwd(), "data");
  if (!existsSync(dataDir)) {
    mkdirSync(dataDir, { recursive: true });
  }
}

/**
 * Creates the leads table if it does not exist.
 */
function createLeadsTable(db: Database.Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      consent INTEGER NOT NULL CHECK (consent IN (0, 1)),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create index on email and created_at for efficient lookups.
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_leads_email_created_at
    ON leads (email, created_at)
  `);

  // Create case-insensitive unique index on email to prevent duplicates.
  db.exec(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_leads_email_unique
    ON leads(email COLLATE NOCASE)
  `);
}

/**
 * Creates the reports table if it does not exist.
 */
function createReportsTable(db: Database.Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS reports (
      id TEXT PRIMARY KEY,
      snapshot TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

/**
 * Returns a singleton database connection, initializing lazily.
 * Creates the data directory and tables on first access.
 */
export function getDb(): Database.Database {
  if (dbInstance) {
    return dbInstance;
  }

  // Check global for hot-reload survival.
  if (globalThis.__dbConnection) {
    dbInstance = globalThis.__dbConnection;
    // Run migrations/creations for hot-reload survival.
    createLeadsTable(dbInstance);
    createReportsTable(dbInstance);
    return dbInstance;
  }

  ensureDataDirectory();

  // Open the database connection (writable by default).
  dbInstance = new Database(DATABASE_PATH);

  // Store in global for hot-reload survival.
  globalThis.__dbConnection = dbInstance;

  // Run migrations/creations.
  createLeadsTable(dbInstance);
  createReportsTable(dbInstance);

  return dbInstance;
}

/**
 * Closes and resets the database connection.
 * Useful for testing and cleanup.
 */
export function closeDb(): void {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
  globalThis.__dbConnection = undefined;
}

// Export a Lead type for type safety.
export interface Lead {
  id: number;
  name: string;
  email: string;
  consent: 0 | 1;
  created_at: string;
}

/**
 * Inserts a new lead into the database.
 * Uses parameterized queries to prevent SQL injection.
 * Returns the actual row from SQLite, including the generated created_at.
 */
export function insertLead(name: string, email: string, consent: 0 | 1): Lead {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO leads (name, email, consent)
    VALUES (?, ?, ?)
  `);
  const info = stmt.run(name, email, consent);
  const lastId = Number(info.lastInsertRowid);

  // Retrieve the actual inserted row to get SQLite's created_at.
  const rowStmt = db.prepare(`
    SELECT id, name, email, consent, created_at
    FROM leads
    WHERE id = ?
  `);
  return rowStmt.get(lastId) as Lead;
}

/**
 * Retrieves all leads from the database, ordered by created_at descending.
 */
export function getAllLeads(): Lead[] {
  const db = getDb();
  const stmt = db.prepare(`
    SELECT id, name, email, consent, created_at
    FROM leads
    ORDER BY created_at DESC
  `);
  return stmt.all() as Lead[];
}

/**
 * Finds a lead by email address.
 */
export function getLeadByEmail(email: string): Lead | undefined {
  const db = getDb();
  const stmt = db.prepare(`
    SELECT id, name, email, consent, created_at
    FROM leads
    WHERE email = ?
    LIMIT 1
  `);
  return stmt.get(email) as Lead | undefined;
}

// Export a Report type for type safety.
export interface Report {
  id: string;
  snapshot: string;
  created_at: string;
}

/**
 * Inserts a new report into the database.
 * Uses parameterized queries to prevent SQL injection.
 * Returns the actual row from SQLite, including the generated created_at.
 */
export function insertReport(id: string, snapshot: string): Report {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO reports (id, snapshot)
    VALUES (?, ?)
  `);
  stmt.run(id, snapshot);

  // Retrieve the actual inserted row to get SQLite's created_at.
  const rowStmt = db.prepare(`
    SELECT id, snapshot, created_at
    FROM reports
    WHERE id = ?
  `);
  return rowStmt.get(id) as Report;
}

/**
 * Finds a report by ID.
 */
export function getReportById(id: string): Report | undefined {
  const db = getDb();
  const stmt = db.prepare(`
    SELECT id, snapshot, created_at
    FROM reports
    WHERE id = ?
    LIMIT 1
  `);
  return stmt.get(id) as Report | undefined;
}