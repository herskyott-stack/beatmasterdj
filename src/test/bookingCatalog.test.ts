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

  it("keeps the cents on folded prices (×1.13, unrounded)", () => {
    expect(findPackage("schools-prom-package")?.pkg.price).toBe("$2,440.80");
    // Prom $2,440.80 flat → $1,221 deposit (50% rounded up), $1,219.80 balance.
    const priced = priceBooking("schools-prom-package", []);
    expect(priced?.totals.hst).toBe(0);
    expect(priced?.totals.total).toBe(2440.8);
    expect(priced?.totals.deposit).toBe(1221);
    expect(priced?.totals.balance).toBe(1219.8);
    expect(findPackage("av-enterprise-av")?.pkg.priceNum).toBe(19492.5);
    expect(findPackage("weddings-essential")?.pkg.priceNum).toBe(2034);
  });

  it("refuses a package or add-on that is not in the catalogue", () => {
    expect(priceBooking("weddings-free", [])).toBeNull();
    expect(priceBooking("weddings-classic", ["made-up"])).toBeNull();
  });
});
