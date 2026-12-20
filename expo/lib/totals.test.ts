import { expect, test } from "bun:test";

import { bookingTotals } from "./totals";

test("flat fee (rate 0), then a 50% deposit", () => {
  // Classic $2,825 + Cold Sparklers $300
  expect(bookingTotals(3125, 0, 0.5)).toEqual({ subtotal: 3125, hst: 0, total: 3125, deposit: 1563, balance: 1562 });
});

test("cents in the price: deposit rounds up to the dollar", () => {
  // Schools Prom Package $2,440.80
  expect(bookingTotals(2440.8, 0, 0.5)).toEqual({ subtotal: 2440.8, hst: 0, total: 2440.8, deposit: 1221, balance: 1219.8 });
});
