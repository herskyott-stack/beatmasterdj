import { Link } from "@/lib/router-compat";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "night", to: "/packages/av", label: "Per night" },
  { id: "install", to: "/installs", label: "Permanent install" },
] as const;

/** Keeps the two ways to buy AV apart: one-night rentals and permanent installs. */
const AvSwitch = ({ active }: { active: "night" | "install" }) => (
  <nav
    aria-label="AV and lighting options"
    className="container mx-auto px-4 mb-12"
  >
    <div className="grid grid-cols-2 gap-1 max-w-md mx-auto rounded-full border border-border bg-card p-1">
      {TABS.map((t) => (
        <Link
          key={t.id}
          to={t.to}
          aria-current={active === t.id ? "page" : undefined}
          className={cn(
            "flex min-h-12 items-center justify-center rounded-full px-3 text-center text-[0.9375rem] font-semibold",
            active === t.id
              ? "bg-primary text-primary-foreground"
              : "text-foreground hover:text-primary",
          )}
        >
          {t.label}
        </Link>
      ))}
    </div>
  </nav>
);

export default AvSwitch;
