import { createFileRoute } from "@tanstack/react-router";
import EmailStatus from "@/pages/admin/EmailStatus";

export const Route = createFileRoute("/admin/email-status")({
  head: () => ({
    meta: [
      { title: "Admin — Beatmaster DJ" },
    ],
  }),
  component: EmailStatus,
});
