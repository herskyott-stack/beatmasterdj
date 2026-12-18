import { createFileRoute } from "@tanstack/react-router";
import PaymentsOverview from "@/pages/admin/PaymentsOverview";

export const Route = createFileRoute("/admin/payments")({
  head: () => ({
    meta: [
      { title: "Admin — Beatmaster DJ" },
    ],
  }),
  component: PaymentsOverview,
});
