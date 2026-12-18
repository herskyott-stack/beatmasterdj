# Architecture Rules

- Validate required browser connection settings before mounting the React app, preventing incomplete service clients from causing a blank screen.
- The web app runs on TanStack Start: pages are file routes under `src/routes/` (thin files that render components from `src/pages/`), and the app shell, providers and head tags live in `src/routes/__root.tsx`. Why: migrated from the Vite single-page setup so pages render on the server.
- Code that touches `window`, `document` or storage runs inside effects or event handlers, never at module scope. Why: route modules are also evaluated on the server.
- New server-side logic for the app's own screens goes in `src/lib/<name>.functions.ts` server functions; scheduled jobs, webhooks and email senders stay as backend functions under `supabase/functions/`. Why: those have fixed URLs that outside callers depend on.
- Styling is Tailwind v4 configured in `src/styles.css` (no tailwind.config); colour tokens stay as HSL triplets wrapped with `hsl(var(--token))`. Why: components read the same tokens directly.
- The phone app lives in `expo/` (Expo Router + NativeWind) and reaches data only through operations declared under `src/routes/api/public/` and called from the generated `expo/lib/api.gen.ts`. Why: installed builds depend on that recorded contract.
- Packages, add-ons, HST and deposit maths live in `src/lib/bookingCatalog.ts`, and reviews in `src/lib/reviews.ts`; the website and the phone API both read them, and the phone checkout is priced on the server from them. Why: prices must never differ between site and app.
