import { createFileRoute } from "@tanstack/react-router";

import { apiError, apiHandlers, apiPost } from "@/lib/api-route";
import { BookingCheckout, BookingCheckoutInput } from "@/lib/api-schemas/booking";
import { buildBookingPayload, callPaymentFunction, priceBooking, underRateLimit } from "@/lib/bookingCheckout.server";

export const Route = createFileRoute("/api/public/booking-checkout")({
  server: {
    handlers: apiHandlers(
      // Guest checkout, like the website: no account. It is safe to leave open because the amount is
      // priced here from the catalogue, the DJ's email address is fixed, and each caller is rate-limited.
      apiPost({
        name: "createBookingCheckout",
        summary: "Signs the service agreement and opens a Stripe checkout for the 50% deposit.",
        public: true,
        input: BookingCheckoutInput,
        output: BookingCheckout,
        handler: async ({ input, request }) => {
          const priced = priceBooking(input.packageId, input.addonIds);
          if (!priced) throw apiError(400, "That package or add-on is no longer offered");
          if (!(await underRateLimit(request, "booking-checkout", 5, 600))) {
            throw apiError(429, "Too many attempts. Please wait a few minutes and try again.");
          }
          const category = priced.category.charAt(0).toUpperCase() + priced.category.slice(1);
          const session = await callPaymentFunction("create-payment", {
            amount: priced.totals.deposit,
            customerEmail: input.email,
            customerName: `${input.firstName} ${input.lastName}`,
            eventDetails: `${input.eventDate} at ${input.eventLocation}`,
            packageName: `${category} - ${priced.pkg.name}`,
            bookingPayload: buildBookingPayload(input, priced),
          });
          const url = session?.["url"];
          const sessionId = session?.["sessionId"];
          if (typeof url !== "string" || typeof sessionId !== "string") {
            throw apiError(502, "The payment page could not be opened");
          }
          return { checkoutUrl: url, sessionId, ...priced.totals };
        },
      }),
    ),
  },
});
