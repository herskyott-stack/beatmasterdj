/** FIRST15 / RETURN20 cover deposits made through Dec 31, 2026 (Ottawa time).
 *  To extend them, change this date and the "December 31, 2026" wording. */
export const PROMOS_END = Date.parse("2027-01-01T00:00:00-05:00");
export const promosActive = (now = Date.now()) => now < PROMOS_END;
