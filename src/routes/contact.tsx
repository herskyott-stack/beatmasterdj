import { createFileRoute } from "@tanstack/react-router";
import ContactPage from "@/pages/ContactPage";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Beatmaster DJ Ottawa" },
      { name: "description", content: "Get a personalized quote within 24 hours. Call (613) 837-4488 or send an inquiry — weddings, corporate, private parties, EDM and karaoke across Ottawa–Gatineau." },
    ],
  }),
  component: ContactPage,
});
