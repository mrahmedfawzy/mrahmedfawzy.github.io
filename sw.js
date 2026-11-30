// Simple shell cache. Never caches Supabase calls, videos (mp4) or other sites.
const CACHE = "gz-shell-v1";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  if (u.origin !== location.origin) return;            // Supabase, CDN, etc: straight to network
  if (/\.(mp4|webm|mov|m4v)$/i.test(u.pathname)) return; // videos: straight to network
  if (r.headers.has("range")) return;
  // network first so updates show up; fall back to cache when offline
  e.respondWith(fetch(r).then(res => {
    if (res.ok && SHELL.some(p => new URL(p, location).href === u.href)) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r).then(m => m || (r.mode === "navigate" ? caches.match("./index.html") : undefined))));
});
