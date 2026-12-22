import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const { getLeadByEmail, insertLead } = vi.hoisted(() => ({
  getLeadByEmail: vi.fn(),
  insertLead: vi.fn(),
}));

vi.mock("../app/lib/db", () => ({
  getLeadByEmail,
  insertLead,
}));

import { POST } from "../app/api/leads/route";

function createRequest(body: unknown): NextRequest {
  return new NextRequest("http://localhost/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

const validLead = {
  name: "Test User",
  email: "test@example.com",
  consent: true,
};

describe("Leads API security", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getLeadByEmail.mockResolvedValue(undefined);
    insertLead.mockResolvedValue({
      id: 1,
      name: "Test User",
      email: "test@example.com",
      consent: 1,
      created_at: "2026-12-21 00:00:00",
    });
  });

  it("creates a valid lead", async () => {
    const response = await POST(createRequest(validLead));
    const data = await response.json();

    expect(response.status).toBe(201);
    expect(data.email).toBe("test@example.com");
    expect(insertLead).toHaveBeenCalledOnce();
  });

  it("rejects an invalid email", async () => {
    const response = await POST(
      createRequest({ ...validLead, email: "invalid-email" })
    );

    expect(response.status).toBe(400);
    expect(insertLead).not.toHaveBeenCalled();
  });

  it("rejects missing consent", async () => {
    const response = await POST(
      createRequest({ ...validLead, consent: false })
    );

    expect(response.status).toBe(400);
    expect(insertLead).not.toHaveBeenCalled();
  });

  it("rejects duplicate email addresses", async () => {
    getLeadByEmail.mockResolvedValue({
      id: 2,
      name: "Existing User",
      email: "test@example.com",
      consent: 1,
      created_at: "2026-12-20 00:00:00",
    });

    const response = await POST(createRequest(validLead));

    expect(response.status).toBe(409);
    expect(insertLead).not.toHaveBeenCalled();
  });

  it("silently accepts honeypot submissions without inserting", async () => {
    const response = await POST(
      createRequest({ ...validLead, website: "spam.example.com" })
    );

    expect(response.status).toBe(200);
    expect(insertLead).not.toHaveBeenCalled();
    expect(getLeadByEmail).not.toHaveBeenCalled();
  });
});
