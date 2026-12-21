import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  getLeadByEmail,
  insertLead,
  type Lead,
} from "../../lib/db";

// Zod schema for input validation.
const leadSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name must be at most 100 characters"),
  email: z.string().trim().email("Invalid email address").max(254, "Email must be at most 254 characters"),
  consent: z.literal(true),
  website: z.string().optional(),
});

type LeadInput = z.infer<typeof leadSchema>;

/**
 * Checks if an error is a SQLite UNIQUE constraint violation.
 * First verifies the error is an Error instance with the expected message,
 * then safely checks the optional code property without using `any`.
 */
function isUniqueConstraintError(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return false;
  }
  if (!error.message.includes("UNIQUE constraint failed")) {
    return false;
  }
  // Safely check optional code property using type guard.
  const errorWithCode = error as Error & { code?: string };
  return errorWithCode.code === "SQLITE_CONSTRAINT_UNIQUE";
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  let body: LeadInput;

  // Parse JSON body; handle malformed JSON gracefully.
  try {
    const rawBody = await req.json();
    const parsed = leadSchema.safeParse(rawBody);
    if (!parsed.success) {
      const issues = parsed.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      }));
      return NextResponse.json(
        { errors: issues },
        { status: 400 }
      );
    }
    body = parsed.data;
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Invalid JSON request body" }, { status: 400 });
    }
    console.error("Unexpected error parsing request:", error);
    return NextResponse.json({ error: "Failed to process request" }, { status: 400 });
  }

  // Extract and normalize.
  const name = body.name;
  const email = body.email.toLowerCase();
  const consent: 0 | 1 = body.consent ? 1 : 0;

  // Honeypot check - if website has any non-empty value, reject silently.
  if (body.website && body.website.trim().length > 0) {
    // Return generic success to not reveal the honeypot.
    return NextResponse.json({ message: "Lead submitted successfully" }, { status: 200 });
  }

  // Check for duplicate email BEFORE inserting (normalized lowercase search).
  const existingLead = getLeadByEmail(email);
  if (existingLead) {
    return NextResponse.json({ error: "A lead with this email already exists" }, { status: 409 });
  }

  // Insert the lead.
  try {
    const lead: Lead = insertLead(name, email, consent);
    return NextResponse.json(
      { id: lead.id, name: lead.name, email: lead.email, created_at: lead.created_at },
      { status: 201 }
    );
  } catch (error) {
    // Handle SQLite UNIQUE constraint violation (race condition prevention).
    if (isUniqueConstraintError(error)) {
      return NextResponse.json({ error: "A lead with this email already exists" }, { status: 409 });
    }

    // Log unexpected errors server-side and return generic message.
    console.error("Database insert error:", error);
    return NextResponse.json({ error: "Failed to submit lead" }, { status: 500 });
  }
}