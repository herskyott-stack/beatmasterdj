import { describe, expect, it } from "vitest";

import { bookingTotals, findPackage } from "@/lib/bookingCatalog";
import { priceBooking } from "@/lib/bookingCheckout.server";

describe("booking totals", () => {
  it("adds no tax: flat fee, total equals subtotal", () => {
    const t = bookingTotals(2825);
    expect(t.hst).toBe(0);
    expect(t.total).toBe(2825);
  });

  it("takes a 50% deposit, rounded up, and leaves the rest as the balance", () => {
    const t = bookingTotals(2035);
    expect(t.total).toBe(2035);
    expect(t.deposit).toBe(1018);
    expect(t.balance).toBe(1017);
  });

  it("prices the phone checkout from the catalogue, add-ons included", () => {
    expect(findPackage("weddings-classic")?.pkg.priceNum).toBe(2825);
    // Classic $2,825 + Cold Sparklers $300 = $3,125 flat → $1,563 deposit (50% rounded up).
    const priced = priceBooking("weddings-classic", ["cold-sparklers"]);
    expect(priced?.totals.hst).toBe(0);
    expect(priced?.totals.total).toBe(3125);
    expect(priced?.totals.deposit).toBe(1563);
  });

  it("refuses a package or add-on that is not in the catalogue", () => {
    expect(priceBooking("weddings-free", [])).toBeNull();
    expect(priceBooking("weddings-classic", ["made-up"])).toBeNull();
  });
});
