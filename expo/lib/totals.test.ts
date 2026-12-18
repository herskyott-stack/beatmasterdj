import { expect, test } from "bun:test";

import { bookingTotals } from "./totals";

test("13% HST, then a 50% deposit", () => {
  // Classic $2,500 + Cold Sparklers $300
  expect(bookingTotals(2800, 0.13, 0.5)).toEqual({ subtotal: 2800, hst: 364, total: 3164, deposit: 1582, balance: 1582 });
});
