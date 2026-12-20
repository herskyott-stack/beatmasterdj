import { Suspense, useEffect, type ReactNode } from "react";
import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  type ErrorComponentProps,
  createRootRouteWithContext,
  useRouter,
} from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/contexts/CartContext";
import { FXProvider } from "@/contexts/FXContext";
import { initializeNativeFeatures } from "@/lib/native";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import { businessStructuredData } from "@/lib/structured-data";
import NotFound from "@/pages/NotFound";
import CookieConsent from "@/components/CookieConsent";
import ScrollToTop from "@/components/ScrollToTop";

const SITE_TITLE = "Beatmaster DJ | Ottawa Wedding & Event DJ";
const SITE_DESCRIPTION =
  "Ottawa & Gatineau wedding DJ Jake Hersky — bilingual EN/FR, live mixing at every package, ceremony to last dance. Wedding packages $2,034–$5,650, flat fee — no taxes added. Corporate and private events too.";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0, viewport-fit=cover" },
      { title: SITE_TITLE },
      { name: "title", content: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "author", content: "Beatmaster DJ" },
      {
        name: "keywords",
        content:
          "wedding DJ Ottawa, wedding DJ Gatineau, bilingual wedding DJ, DJ de mariage Ottawa, corporate event DJ Ottawa, Beatmaster DJ, DJ Hersky",
      },
      // Open Graph / Facebook
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://beatmasterdj.ca/" },
      { property: "og:title", content: SITE_TITLE },
      {
        property: "og:description",
        content:
          "Ottawa & Gatineau wedding DJ Jake Hersky — bilingual EN/FR, live mixing at every package, ceremony to last dance. Wedding packages $2,034–$5,650, flat fee — no taxes added.",
      },
      { property: "og:image", content: "https://beatmasterdj.ca/pwa-512x512.png" },
      // Twitter
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:url", content: "https://beatmasterdj.ca/" },
      { name: "twitter:title", content: SITE_TITLE },
      {
        name: "twitter:description",
        content:
          "Ottawa & Gatineau wedding DJ Jake Hersky — bilingual EN/FR, live mixing at every package. Wedding packages $2,034–$5,650, flat fee — no taxes added.",
      },
      { name: "twitter:image", content: "https://beatmasterdj.ca/pwa-512x512.png" },
      // Installable app tags
      { name: "theme-color", content: "#FFFBF6" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { name: "apple-mobile-web-app-title", content: "Beatmaster DJ" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "application-name", content: "Beatmaster DJ" },
      { name: "format-detection", content: "telephone=no" },
      { name: "msapplication-TileColor", content: "#FFFBF6" },
      { name: "msapplication-tap-highlight", content: "no" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap",
      },
      { rel: "canonical", href: "https://beatmasterdj.ca/" },
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/pwa-192x192.png" },
      { rel: "icon", type: "image/png", sizes: "512x512", href: "/pwa-512x512.png" },
      { rel: "apple-touch-startup-image", href: "/pwa-512x512.png" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(businessStructuredData) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: RootError,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

const PageFallback = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <p className="text-muted-foreground font-display tracking-wider uppercase text-sm">Loading…</p>
  </div>
);

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    initializeNativeFeatures();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <FXProvider>
        <CartProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <ScrollToTop />
            <Suspense fallback={<PageFallback />}>
              <Outlet />
            </Suspense>
            <CookieConsent />
          </TooltipProvider>
        </CartProvider>
      </FXProvider>
    </QueryClientProvider>
  );
}

function RootError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-5">
      <div className="max-w-md text-center">
        <h1 className="text-3xl md:text-4xl">This page didn't load</h1>
        <p className="mt-4">Something went wrong on our side. Please try again.</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Try again
          </button>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md border border-border px-6 py-3 font-semibold text-foreground hover:bg-muted"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
