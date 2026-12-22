const { loadEnvConfig } = require("@next/env");
const Database = require("better-sqlite3");
const postgres = require("postgres").default;

loadEnvConfig(process.cwd());

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is missing");
  }

  const sqlite = new Database("data/leads.db", { readonly: true });
  const sql = postgres(process.env.DATABASE_URL, {
    ssl: "require",
    connect_timeout: 10,
    max: 1,
  });

  try {
    const leads = sqlite.prepare("SELECT * FROM leads").all();
    const reports = sqlite.prepare("SELECT * FROM reports").all();

    await sql.begin(async (tx) => {
      await tx`
        CREATE TABLE IF NOT EXISTS leads (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          consent SMALLINT NOT NULL CHECK (consent IN (0, 1)),
          created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `;

      await tx`
        CREATE UNIQUE INDEX IF NOT EXISTS idx_leads_email_unique
        ON leads (LOWER(email))
      `;

      await tx`
        CREATE INDEX IF NOT EXISTS idx_leads_email_created_at
        ON leads (email, created_at)
      `;

      await tx`
        CREATE TABLE IF NOT EXISTS reports (
          id TEXT PRIMARY KEY,
          snapshot TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `;

      for (const lead of leads) {
        const timestamp = lead.created_at.replace(" ", "T") + "+00:00";

        await tx`
          INSERT INTO leads (id, name, email, consent, created_at)
          VALUES (
            ${lead.id}, ${lead.name}, ${lead.email},
            ${lead.consent}, ${timestamp}
          )
          ON CONFLICT (id) DO NOTHING
        `;
      }

      for (const report of reports) {
        const timestamp = report.created_at.replace(" ", "T") + "+00:00";

        await tx`
          INSERT INTO reports (id, snapshot, created_at)
          VALUES (${report.id}, ${report.snapshot}, ${timestamp})
          ON CONFLICT (id) DO NOTHING
        `;

        const [saved] = await tx`
          SELECT snapshot FROM reports WHERE id = ${report.id}
        `;

        if (!saved || saved.snapshot !== report.snapshot) {
          throw new Error(`Report verification failed: ${report.id}`);
        }
      }

      if (leads.length > 0) {
        await tx`
          SELECT setval(
            pg_get_serial_sequence('leads', 'id'),
            (SELECT MAX(id) FROM leads)
          )
        `;
      }
    });

    console.log("Migration successful");
    console.log("Leads migrated:", leads.length);
    console.log("Reports migrated:", reports.length);
    console.log("Report snapshots verified");
  } finally {
    sqlite.close();
    await sql.end();
  }
}

main().catch((error) => {
  console.error("Migration failed:", error.message);
  process.exitCode = 1;
});
