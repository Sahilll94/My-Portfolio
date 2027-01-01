/* global self, caches */
const PREFIX = "dev-by-sahil-pwa-";
const VERSION = "__PWA_BUILD_VERSION__";
const CORE = PREFIX + VERSION + "-core";
const RUNTIME = PREFIX + VERSION + "-runtime";
const VIDEOS = PREFIX + VERSION + "-videos";
const PREVIEW_IMAGES = /*__PWA_PREVIEW_IMAGES__*/ [];
const MAX_VIDEO_BYTES = 1536 * 1024;
const MAX_VIDEO_ENTRIES = 9;
const VIDEO_PATH = /^\/videos\/[a-z0-9-]+\.webm$/i;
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

async function trim(cache, limit = MAX_RUNTIME_ENTRIES) {
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - limit)).map(key => cache.delete(key)));
}

function isBuildAsset(url) {
  return url.origin === self.location.origin &&
    url.pathname.startsWith("/_next/static/") && !url.pathname.endsWith(".map");
}

async function warmPage(cache, path) {
  const response = await fetch(path, { cache: "reload", headers: { Accept: "text/html" } });
  if (!valid(response) || !response.headers.get("content-type")?.includes("text/html")) return;
  await cache.put(path, response.clone());
  // Cache only referenced, hashed Next.js assets.
  const html = await response.text();
  const assets = new Set(html.match(/\/_next\/static\/[^\s"'<>\\]+?\.(?:js|css|woff2)(?=["'\s<>\\]|$)/g) || []);
  await Promise.allSettled([...assets].map(async asset => {
    if (isBuildAsset(new URL(asset, self.location.origin))) await cache.add(asset);
  }));
}

// Optional previews must not hold installation open indefinitely on slow connections.
async function warmPreviews(cache) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  let index = 0;
  try {
    await Promise.all(Array.from({ length: Math.min(6, PREVIEW_IMAGES.length) }, async () => {
      while (!controller.signal.aborted && index < PREVIEW_IMAGES.length) {
        const path = PREVIEW_IMAGES[index++];
        try {
          const response = await fetch(path, { cache: "reload", signal: controller.signal });
          await put(cache, path, response);
        } catch { /* Missing/slow optional previews can still load normally on demand. */ }
      }
    }));
  } finally { clearTimeout(timer); }
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CORE);
    // A successful installation guarantees the PDF and offline page are stored.
    await cache.addAll(CORE_FILES.map(path => new Request(path, { cache: "reload" })));
    await Promise.allSettled([
      ...["/", "/resume"].map(path => warmPage(cache, path)),
      warmPreviews(cache),
    ]);
    // Native browser installation only; update silently without forcing a reload.
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    await Promise.all((await caches.keys())
      .filter(key => key.startsWith(PREFIX) && key !== CORE && key !== RUNTIME && key !== VIDEOS)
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

async function mediaRange(response, range, fallbackType = "application/pdf") {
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
      "Content-Type": response.headers.get("content-type") || fallbackType,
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
  return range ? mediaRange(previous, range) : previous;
}

// These are public, build-versioned assets. Serve cached bytes immediately;
// a cold miss must wait for the original request, not an artificial timeout.
function respondWithImage(event) {
  const request = event.request;
  const response = (async () => {
    const hit = await cached(request);
    if (hit) return { response: hit, stored: Promise.resolve() };
    try {
      const result = await fetch(request);
      const cache = await caches.open(RUNTIME);
      const stored = put(cache, request, result).then(() => trim(cache));
      return { response: result, stored };
    } catch {
      return { response: new Response(null, { status: 503 }), stored: Promise.resolve() };
    }
  })();
  event.respondWith(response.then(result => result.response));
  event.waitUntil(response.then(result => result.stored).catch(() => undefined));
}

// Keep the original streaming response on a cold request. Cache only complete,
// small clips already requested by a viewer; never fetch an extra full copy.
function respondWithVideo(event) {
  const request = event.request;
  const response = (async () => {
    const cache = await caches.open(VIDEOS);
    const key = request.url;
    const range = request.headers.get("range");
    const hit = await cache.match(key);
    if (hit) return {
      response: range ? await mediaRange(hit, range, "video/webm") : hit,
      stored: Promise.resolve(),
    };
    try {
      const result = await fetch(request);
      const length = Number(result.headers.get("content-length"));
      const type = result.headers.get("content-type") || "";
      const completeRange = /^bytes 0-(\d+)\/(\d+)$/.exec(result.headers.get("content-range") || "");
      const full = result.status === 200 ||
        (result.status === 206 && completeRange &&
          Number(completeRange[1]) + 1 === Number(completeRange[2]) &&
          Number(completeRange[2]) === length);
      let stored = Promise.resolve();
      if (type.startsWith("video/") && full && length > 0 && length <= MAX_VIDEO_BYTES) {
        const copy = result.clone();
        let whole = copy;
        if (result.status === 206) {
          const headers = new Headers(copy.headers);
          headers.delete("content-range");
          whole = new Response(copy.body, { status: 200, headers });
        }
        stored = put(cache, key, whole).then(() => trim(cache, MAX_VIDEO_ENTRIES));
      }
      return { response: result, stored };
    } catch {
      return { response: new Response(null, { status: 503 }), stored: Promise.resolve() };
    }
  })();
  event.respondWith(response.then(result => result.response));
  event.waitUntil(response.then(result => result.stored).catch(() => undefined));
}

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname === PDF && !url.search) {
    event.respondWith(resumePDF(request));
  } else if (request.mode === "navigate") {
    event.respondWith(navigation(request, url));
  } else if (!url.search && VIDEO_PATH.test(url.pathname)) {
    respondWithVideo(event);
  } else if (request.headers.has("rsc") || url.searchParams.has("_rsc") ||
             request.headers.has("range") || url.pathname.startsWith("/api/")) {
    // Do not cache Next RSC payloads, APIs or arbitrary range requests.
    return;
  } else if (isBuildAsset(url) || CORE_FILES.includes(url.pathname)) {
    event.respondWith(cacheFirst(request));
  } else if (request.destination === "image" &&
             IMAGE_PATH.test(url.pathname)) {
    respondWithImage(event);
  }
});
