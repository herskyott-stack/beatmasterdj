import { createFileRoute } from "@tanstack/react-router";
import LessonsAdmin from "@/pages/admin/LessonsAdmin";

export const Route = createFileRoute("/admin/lessons/")({
  head: () => ({
    meta: [
      { title: "Admin — Beatmaster DJ" },
    ],
  }),
  component: LessonsAdmin,
});
