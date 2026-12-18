import { createFileRoute } from "@tanstack/react-router";
import LessonsRecordStudio from "@/pages/admin/LessonsRecordStudio";

export const Route = createFileRoute("/admin/lessons/record/$lessonId")({
  head: () => ({
    meta: [
      { title: "Admin — Beatmaster DJ" },
    ],
  }),
  component: LessonsRecordStudio,
});
