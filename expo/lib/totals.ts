export type Totals = { subtotal: number; hst: number; total: number; deposit: number; balance: number };

/** The same sums the backend charges: flat fee (the server's rate is 0, so total = subtotal), then the deposit share of the total, rounded up to the dollar. */
export function bookingTotals(subtotal: number, hstRate: number, depositRate: number): Totals {
  const hst = Math.round(subtotal * hstRate * 100) / 100;
  const total = Math.round((subtotal + hst) * 100) / 100;
  const deposit = Math.ceil(total * depositRate);
  const balance = Math.round((total - deposit) * 100) / 100;
  return { subtotal, hst, total, deposit, balance };
}
