import { createFileRoute } from "@tanstack/react-router";
import InstallsPage from "@/pages/InstallsPage";

export const Route = createFileRoute("/installs")({
  head: () => ({
    meta: [
      { title: "Club & Bar Lighting and Sound Installs in Ottawa | Beatmaster DJ" },
      { name: "description", content: "Permanent lighting and sound for Ottawa clubs, bars, event centres and small businesses. Wireless DMX, staff training and care plans. Installs from $5,900." },
    ],
  }),
  component: InstallsPage,
});
