import { describe, expect, it } from "vitest";

import { bookingTotals, findPackage } from "@/lib/bookingCatalog";
import { priceBooking } from "@/lib/bookingCheckout.server";

describe("booking totals", () => {
  it("adds 13% HST to the order", () => {
    const t = bookingTotals(2500);
    expect(t.hst).toBe(325);
    expect(t.total).toBe(2825);
  });

  it("takes a 50% deposit and leaves the rest as the balance", () => {
    const t = bookingTotals(2000);
    expect(t.total).toBe(2260);
    expect(t.deposit).toBe(1130);
    expect(t.balance).toBe(1130);
  });

  it("prices the phone checkout from the catalogue, add-ons included", () => {
    expect(findPackage("weddings-classic")?.pkg.priceNum).toBe(2500);
    // Classic $2,500 + Cold Sparklers $300 = $2,800 → $3,164 with HST → $1,582 deposit.
    const priced = priceBooking("weddings-classic", ["cold-sparklers"]);
    expect(priced?.totals.total).toBe(3164);
    expect(priced?.totals.deposit).toBe(1582);
  });

  it("refuses a package or add-on that is not in the catalogue", () => {
    expect(priceBooking("weddings-free", [])).toBeNull();
    expect(priceBooking("weddings-classic", ["made-up"])).toBeNull();
  });
});
