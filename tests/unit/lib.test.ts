import { describe, expect, it, beforeEach } from "vitest";
import { formatMonth, formatRange, isoMonth } from "@/lib/dates";
import { contactSchema } from "@/lib/contact-schema";
import { rateLimit, __resetRateLimit } from "@/lib/rate-limit";
import { buildVCard } from "@/lib/vcard";
import { exitPoint, box } from "@/lib/diagram-geometry";
import { profile } from "@/config/profile";

describe("dates", () => {
  it("formats months", () => {
    expect(formatMonth("2026-10")).toBe("Oct 2026");
    expect(formatMonth("2027-12", "long")).toBe("December 2027");
    expect(formatMonth("")).toBe("");
    expect(formatMonth("2026-13")).toBe("");
  });
  it("formats ranges with present", () => {
    expect(formatRange("2023-08", "2025-04")).toBe("Aug 2023 – Apr 2025");
    expect(formatRange("2023-08", null)).toBe("Aug 2023 – Present");
    expect(isoMonth("2025-04")).toBe("2025-04");
  });
});

describe("contact schema", () => {
  const valid = {
    name: "Ada Lovelace",
    email: "ada@example.com",
    organization: "",
    message: "Hello Omar, I'd like to talk.",
  };
  it("accepts a valid message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects bad email, short message and filled honeypot", () => {
    const r = contactSchema.safeParse({
      ...valid,
      email: "nope",
      message: "hi",
      website: "spam.example",
    });
    expect(r.success).toBe(false);
    const paths = r.success ? [] : r.error.issues.map((i) => i.path[0]);
    expect(paths).toEqual(expect.arrayContaining(["email", "message", "website"]));
  });
  it("trims whitespace", () => {
    const r = contactSchema.parse({ ...valid, name: "  Ada  " });
    expect(r.name).toBe("Ada");
  });
});

describe("rate limit", () => {
  beforeEach(() => __resetRateLimit());
  it("blocks after the limit and resets after the window", () => {
    const t = 1_000_000;
    for (let i = 0; i < 3; i++) expect(rateLimit("k", 3, 1000, t).ok).toBe(true);
    expect(rateLimit("k", 3, 1000, t).ok).toBe(false);
    expect(rateLimit("k", 3, 1000, t + 1001).ok).toBe(true);
  });
});

describe("vCard", () => {
  it("contains name, title and links, and no empty email", () => {
    const card = buildVCard(
      { ...profile, contact: { email: "", phone: "" } },
      "https://example.com",
    );
    expect(card).toMatch(/^BEGIN:VCARD\r\nVERSION:3.0/);
    expect(card).toContain("FN:Omar Abdelhadi");
    expect(card).toContain("TITLE:Software Engineer");
    expect(card).toContain("URL:https://example.com");
    expect(card).not.toContain("EMAIL");
    expect(card).not.toContain("TEL");
    expect(card.trim().endsWith("END:VCARD")).toBe(true);
  });
  it("includes email when configured", () => {
    const card = buildVCard({ ...profile, contact: { email: "hi@example.com", phone: "" } });
    expect(card).toContain("EMAIL;TYPE=INTERNET:hi@example.com");
  });
});

describe("diagram geometry", () => {
  it("places edge endpoints on the box border plus gap", () => {
    const n = { id: "a", label: "A", x: 0, y: 0, kind: "service" as const, description: "" };
    const b = box(n);
    const [x, y] = exitPoint(n, 1000, b.cy, 6);
    expect(x).toBeCloseTo(b.x + b.w + 6);
    expect(y).toBeCloseTo(b.cy);
  });
});
