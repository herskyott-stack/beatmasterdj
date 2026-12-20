import { createFileRoute } from "@tanstack/react-router";
import BookingPage from "@/pages/BookingPage";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book Your Event — Beatmaster DJ · Ottawa DJ for Weddings & Events" },
      { name: "description", content: "Book DJ Hersky (Beatmaster DJ) for your wedding, corporate or private event in Ottawa. Wedding packages from $2,034, 500+ events, 15+ years. Check your date today." },
    ],
  }),
  component: BookingPage,
});
