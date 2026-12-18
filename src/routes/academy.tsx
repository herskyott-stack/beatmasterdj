import { createFileRoute } from "@tanstack/react-router";
import AcademyPage from "@/pages/AcademyPage";

export const Route = createFileRoute("/academy")({
  head: () => ({
    meta: [
      { title: "DJ Academy & Lessons — Beatmaster DJ" },
      { name: "description", content: "24 modules of step-by-step DJ training from a working pro — DJ lessons with Beatmaster DJ Academy, Ottawa." },
    ],
  }),
  component: AcademyPage,
});
