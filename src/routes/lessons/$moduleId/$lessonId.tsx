import { createFileRoute } from "@tanstack/react-router";
import LessonView from "@/pages/LessonView";

export const Route = createFileRoute("/lessons/$moduleId/$lessonId")({
  head: () => ({
    meta: [
      { title: "DJ Academy & Lessons — Beatmaster DJ" },
      { name: "description", content: "24 modules of step-by-step DJ training from a working pro — DJ lessons with Beatmaster DJ Academy, Ottawa." },
    ],
  }),
  component: LessonView,
});
