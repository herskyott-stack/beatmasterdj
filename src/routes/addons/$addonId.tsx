import { createFileRoute } from "@tanstack/react-router";
import AddonDetailPage from "@/pages/AddonDetailPage";

export const Route = createFileRoute("/addons/$addonId")({
  component: AddonDetailPage,
});
