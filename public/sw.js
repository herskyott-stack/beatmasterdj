// Kill-switch for the retired VitePWA service worker (Dec 2026).
// Browsers that still have the old worker fetch this on their next update check;
// it wipes every cache, unregisters itself, and reloads open tabs onto the live site.
// No fetch handler, so nothing is ever served from cache. The site never registers this file.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      // Unregister first so the reload below goes to the network, not to any worker.
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: "window" });
      await Promise.all(clients.map((client) => client.navigate(client.url).catch(() => {})));
    })()
  );
});
