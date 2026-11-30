const CACHE = "sakaysure-v09-auth";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/base.css",
  "./css/components.css",
  "./css/glassmorphism.css",
  "./css/landing.css",
  "./css/layout.css",
  "./css/responsive.css",
  "./css/themes.css",
  "./css/variables.css",
  "./js/app.js",
  "./js/auth/auth-ui.js",
  "./js/auth/session.js",
  "./js/core/graph.js",
  "./js/core/optimizer.js",
  "./js/core/prediction.js",
  "./js/core/scoring.js",
  "./js/core/validation.js",
  "./js/features/budget.js",
  "./js/features/weekly.js",
  "./js/services/config.js",
  "./js/services/indexeddb.js",
  "./js/services/supabase.js",
  "./js/services/sync.js",
  "./js/ui/navigation.js",
  "./js/ui/results.js",
  "./js/ui/theme.js",
  "./js/utils/formatters.js",
  "./data/routes.json",
  "./assets/icons/favicon.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/images/commute.svg",
];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (event) =>
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("sakaysure-") && k !== CACHE)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (
    request.method !== "GET" ||
    new URL(request.url).origin !== self.location.origin
  )
    return;
  const url = new URL(request.url);
  const allowed = ASSETS.some(
    (p) => new URL(p, self.registration.scope).pathname === url.pathname,
  );
  if (!allowed && request.mode !== "navigate") return;
  event.respondWith(
    caches.match(request).then(
      (cached) =>
        cached ||
        fetch(request).catch((err) => {
          if (request.mode === "navigate")
            return caches.match(
              new URL("./index.html", self.registration.scope),
            );
          throw err;
        }),
    ),
  );
});
