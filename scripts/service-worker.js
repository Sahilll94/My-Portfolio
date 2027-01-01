/* global self, caches */
const PREFIX = "dev-by-sahil-pwa-";
const VERSION = "__PWA_BUILD_VERSION__";
const CORE = PREFIX + VERSION + "-core";
const RUNTIME = PREFIX + VERSION + "-runtime";
const PDF = "/sahil-resume.pdf";
const OFFLINE = "/pwa/offline.html";
const CORE_FILES = [
  OFFLINE, PDF, "/manifest.webmanifest", "/pwa/icon-192.png",
  "/pwa/icon-512.png", "/pwa/maskable-512.png", "/pdf.worker.min.mjs",
];
const PAGES = new Set(["/", "/resume", "/blog"]);
const IMAGE_PATH = /^\/(?:_next\/image(?:$|\?)|projects\/|skills\/|achievements\/|badges\/|companies\/|[^/]+\.(?:webp|png|jpe?g|svg|ico)$)/i;
const MAX_RUNTIME_ENTRIES = 100;

function valid(response) {
  return response.ok && response.status === 200 && response.type !== "opaque";
}

async function put(cache, request, response) {
  if (valid(response)) {
    try { await cache.put(request, response.clone()); } catch { /* Storage can be unavailable. */ }
  }
}

async function trim(cache) {
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - MAX_RUNTIME_ENTRIES)).map(key => cache.delete(key)));
}

function isBuildAsset(url) {
  return url.origin === self.location.origin &&
    url.pathname.startsWith("/_next/static/") && !url.pathname.endsWith(".map");
}

async function warmPage(cache, path) {
  const response = await fetch(path, { cache: "reload", headers: { Accept: "text/html" } });
  if (!valid(response) || !response.headers.get("content-type")?.includes("text/html")) return;
  await cache.put(path, response.clone());
  // Cache only referenced, hashed Next.js assets. No media/video prefetch.
  const html = await response.text();
  const assets = new Set(html.match(/\/_next\/static\/[^\s"'<>\\]+?\.(?:js|css|woff2)(?=["'\s<>\\]|$)/g) || []);
  await Promise.allSettled([...assets].map(async asset => {
    if (isBuildAsset(new URL(asset, self.location.origin))) await cache.add(asset);
  }));
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CORE);
    // A successful installation guarantees the PDF and offline page are stored.
    await cache.addAll(CORE_FILES.map(path => new Request(path, { cache: "reload" })));
    await Promise.allSettled(["/", "/resume"].map(path => warmPage(cache, path)));
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    await Promise.all((await caches.keys())
      .filter(key => key.startsWith(PREFIX) && key !== CORE && key !== RUNTIME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", event => {
  if (event.data?.type === "SKIP_WAITING") event.waitUntil(self.skipWaiting());
  if (event.data?.type === "PWA_STATUS" && event.ports[0]) {
    event.waitUntil((async () => {
      const cache = await caches.open(CORE);
      event.ports[0].postMessage({ ready: Boolean(await cache.match(PDF) && await cache.match(OFFLINE)) });
    })());
  }
});

async function cached(request) {
  return (await (await caches.open(CORE)).match(request)) ||
    (await (await caches.open(RUNTIME)).match(request));
}

async function cacheFirst(request) {
  const hit = await cached(request);
  if (hit) return hit;
  const response = await fetch(request);
  const cache = await caches.open(RUNTIME);
  await put(cache, request, response);
  await trim(cache);
  return response;
}

// Network-first with a bounded wait prevents stale resume content while online.
async function network(request, timeout = 3500) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try { return await fetch(request, { signal: controller.signal }); }
  finally { clearTimeout(id); }
}

async function navigation(request, url) {
  try {
    const response = await network(request, 5000);
    if (response.status < 500) {
      if (PAGES.has(url.pathname) && !url.search &&
          response.headers.get("content-type")?.includes("text/html")) {
        await put(await caches.open(CORE), url.pathname, response);
      }
      return response;
    }
  } catch { /* Fall back to the offline snapshot. */ }
  // A dedicated offline resume is independent of React and its lazy PDF viewer.
  if (url.pathname !== "/resume") {
    const hit = !url.search && PAGES.has(url.pathname) && await cached(url.pathname);
    if (hit) return hit;
  }
  const fallback = await cached(OFFLINE);
  return fallback || new Response("You're offline. Reconnect to load the portfolio.", { status: 503 });
}

async function pdfRange(response, range) {
  const bytes = await response.arrayBuffer();
  const size = bytes.byteLength;
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  const invalid = () => new Response(null, {
    status: 416, headers: { "Content-Range": "bytes */" + size },
  });
  if (!match || (!match[1] && !match[2])) return invalid();
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (start < 0 || start >= size || end < start) return invalid();
  return new Response(bytes.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Range": "bytes " + start + "-" + end + "/" + size,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
    },
  });
}

async function resumePDF(request) {
  const cache = await caches.open(CORE);
  const range = request.headers.get("range");
  try {
    const response = await network(request);
    if (valid(response)) await put(cache, PDF, response);
    if (response.status < 500) return response;
  } catch { /* The last complete PDF remains usable offline. */ }
  const previous = await cache.match(PDF);
  if (!previous) return new Response("Resume is unavailable offline.", { status: 503 });
  return range ? pdfRange(previous, range) : previous;
}

async function publicImage(request) {
  const cache = await caches.open(RUNTIME);
  try {
    const response = await network(request, 2500);
    await put(cache, request, response);
    await trim(cache);
    return response;
  } catch {
    return (await cache.match(request)) || new Response(null, { status: 503 });
  }
}

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname === PDF && !url.search) {
    event.respondWith(resumePDF(request));
  } else if (request.mode === "navigate") {
    event.respondWith(navigation(request, url));
  } else if (request.headers.has("rsc") || url.searchParams.has("_rsc") ||
             request.headers.has("range") || url.pathname.startsWith("/api/")) {
    // Don't cache Next RSC payloads, private APIs or partial video content.
    return;
  } else if (isBuildAsset(url) || CORE_FILES.includes(url.pathname)) {
    event.respondWith(cacheFirst(request));
  } else if (request.destination === "image" &&
             IMAGE_PATH.test(url.pathname)) {
    event.respondWith(publicImage(request));
  }
});
