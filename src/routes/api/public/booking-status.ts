import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { apiError, apiGet, apiHandlers } from "@/lib/api-route";
import { BookingPaymentStatus } from "@/lib/api-schemas/booking";
import { callPaymentFunction } from "@/lib/bookingCheckout.server";

export const Route = createFileRoute("/api/public/booking-status")({
  server: {
    handlers: apiHandlers(
      // Only says whether the deposit behind a checkout the caller started has been paid.
      apiGet({
        name: "getBookingPaymentStatus",
        public: true,
        input: z.object({ sessionId: z.string().regex(/^cs_[A-Za-z0-9_]{10,200}$/) }),
        output: BookingPaymentStatus,
        handler: async ({ input }) => {
          const result = await callPaymentFunction("verify-booking-payment", { sessionId: input.sessionId });
          if (!result) throw apiError(502, "The payment could not be checked");
          return { paid: result["paid"] === true };
        },
      }),
    ),
  },
});
