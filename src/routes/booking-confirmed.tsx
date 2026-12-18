import { createFileRoute } from "@tanstack/react-router";
import BookingConfirmed from "@/pages/BookingConfirmed";

export const Route = createFileRoute("/booking-confirmed")({
  component: BookingConfirmed,
});
