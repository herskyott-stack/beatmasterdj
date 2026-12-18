import { createFileRoute } from "@tanstack/react-router";
import Lessons from "@/pages/Lessons";

export const Route = createFileRoute("/lessons/")({
  head: () => ({
    meta: [
      { title: "DJ Academy & Lessons — Beatmaster DJ" },
      { name: "description", content: "24 modules of step-by-step DJ training from a working pro — DJ lessons with Beatmaster DJ Academy, Ottawa." },
    ],
  }),
  component: Lessons,
});
