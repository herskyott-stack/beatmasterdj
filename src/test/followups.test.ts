import { describe, expect, it } from "vitest";
import { buildEmailDraft, discountForPromo, followupBlocked, type EmailDraftKey } from "@/lib/djPackages";

const now = Date.parse("2027-01-20T12:00:00Z");
const ago = (d: number) => new Date(now - d * 86_400_000).toISOString();
const check = (key: EmailDraftKey, days: number, metadata: Record<string, unknown> = {}) =>
  followupBlocked(key, { created_at: ago(days), metadata }, now);

describe("follow-ups", () => {
  it("allows the first one from day 3 to 6 months", () => {
    expect(check("followup1", 2)).toMatch(/Too soon/);
    expect(check("followup1", 4)).toBeNull();
    expect(check("followup1", 181)).toMatch(/6 months/);
  });
  it("stops when they said no, booked, or the event passed", () => {
    expect(check("followup1", 5, { status: "Lost" })).toMatch(/Don't email/);
    expect(check("followup1", 5, { status: "Booked" })).toMatch(/booked/);
    expect(check("followup1", 30, { event_date: "2027-01-10" })).toMatch(/passed/);
  });
  it("sends the last one once, a week after the first", () => {
    expect(check("followup2", 12)).toMatch(/first follow-up/);
    expect(check("followup2", 12, { emails_sent: { followup1: ago(3) } })).toMatch(/7 days/);
    expect(check("followup2", 12, { emails_sent: { followup1: ago(8) } })).toBeNull();
    expect(check("followup2", 30, { emails_sent: { followup1: ago(20), followup2: ago(9) } })).toMatch(/already/);
  });
  it("asks for a review only after a booked event", () => {
    expect(check("review", 60)).toMatch(/booked clients/);
    expect(check("review", 60, { status: "Booked", event_date: "2027-02-10" })).toMatch(/hasn't happened/);
    expect(check("review", 60, { status: "Booked", event_date: "2027-01-10" })).toBeNull();
  });
  it("leaves no blanks in the text and never blocks the booking emails", () => {
    for (const k of ["followup1", "followup2", "review"] as const) {
      const d = buildEmailDraft(k, { name: "Sam Lee", email: "s@x.ca" }, null, { packagePrice: 0, customTotal: null, discountPct: 0, depositPct: 50 });
      expect(d.body).toContain("Hi Sam,");
      expect(d.body).not.toMatch(/undefined|null|\[|—/);
    }
    expect(check("deposit", 400)).toBeNull();
  });
  it("gives no discount for an expired code", () => {
    expect(discountForPromo("FIRST15", Date.parse("2026-12-31T12:00:00-05:00"))).toBe(15);
    expect(discountForPromo("FIRST15", now)).toBe(0);
  });
});
