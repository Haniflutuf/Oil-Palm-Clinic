// Oil Palm Clinic offline support.
// Change VERSION whenever you want every visitor to download a fresh copy of the core files.
const VERSION = "opc-2026-12-01b";
const CORE = ["./", "index.html", "data.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "favicon.png"];
const PHOTOS = "opc-photos";

self.addEventListener("install", event => {
  event.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== PHOTOS).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const isPhoto = req => req.destination === "image" || /\.(jpe?g|png|webp|gif)(\?|$)/i.test(new URL(req.url).pathname);
const isFont = url => url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";

// Pages and data: try the network first so updates show at once; fall back to the saved copy offline.
async function networkFirst(req){
  const cache = await caches.open(VERSION);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(req, {ignoreSearch: true});
    if (hit) return hit;
    if (req.mode === "navigate") return cache.match("index.html");
    throw err;
  }
}

// Photos and fonts: use the saved copy if there is one, otherwise download and save it.
async function cacheFirst(req, name){
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") cache.put(req, res.clone());
  return res;
}

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (isFont(url)) return event.respondWith(cacheFirst(req, VERSION));
  if (isPhoto(req)) return event.respondWith(cacheFirst(req, PHOTOS).catch(() => new Response("", {status: 404})));
  if (url.origin === self.location.origin) return event.respondWith(networkFirst(req));
});

// The page can ask for all photos to be saved for offline use.
self.addEventListener("message", event => {
  if (event.data && event.data.type === "save-photos"){
    event.waitUntil(caches.open(PHOTOS).then(async cache => {
      for (const src of event.data.urls){
        if (await cache.match(src)) continue;
        try {
          const res = await fetch(src, {mode: new URL(src, self.location).origin === self.location.origin ? "same-origin" : "no-cors"});
          if (res.ok || res.type === "opaque") await cache.put(src, res);
        } catch (e) {}
      }
    }));
  }
});
