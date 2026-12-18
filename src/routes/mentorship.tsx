import { createFileRoute } from "@tanstack/react-router";
import MentorshipPage from "@/pages/MentorshipPage";

export const Route = createFileRoute("/mentorship")({
  head: () => ({
    meta: [
      { title: "DJ Mentorship — Beatmaster DJ Academy" },
      { name: "description", content: "1-on-1 DJ mentorship with DJ Hersky: go from bedroom DJ to booked and paid. Real technique and real business, weekly sessions in Ottawa or online." },
    ],
  }),
  component: MentorshipPage,
});
