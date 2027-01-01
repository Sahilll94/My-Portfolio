import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const origin = "https://devbysahil.com";
const workerSource = (await readFile(new URL("./service-worker.js", import.meta.url), "utf8"))
  .replace("/*__PWA_PREVIEW_IMAGES__*/ []", JSON.stringify([
    "/projects/previews/travel-book.webp", "/badges/google/4270333.webp",
  ]));
const pdf = new Uint8Array([37, 80, 68, 70, 45, 49, 46, 55]);
const video = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]);
const videoPath = "/videos/demo.webm";
const href = input => new URL(typeof input === "string" ? input : input.url, origin).href;

function harness() {
  const handlers = new Map();
  const stores = new Map();
  let online = true;
  let fail = false;
  let currentPdf = pdf;
  const downloads = [];
  const RequestMock = function(input, options) { return new Request(href(input), options); };
  async function fetchMock(input, options) {
    const url = new URL(href(input));
    downloads.push(url.pathname);
    if (!online || (fail && url.pathname === "/sahil-resume.pdf")) throw new Error("offline");
    if (url.pathname === "/sahil-resume.pdf") return new Response(currentPdf, { headers: { "Content-Type": "application/pdf" } });
    if (url.pathname === videoPath) {
      const range = input.headers?.get("range");
      const match = /^bytes=(\d+)-(\d*)$/.exec(range || "");
      if (match) {
        const start = Number(match[1]);
        const end = match[2] ? Math.min(Number(match[2]), video.length - 1) : video.length - 1;
        return new Response(video.slice(start, end + 1), {
          status: 206,
          headers: {
            "Content-Type": "video/webm",
            "Content-Range": `bytes ${start}-${end}/${video.length}`,
            "Content-Length": String(end - start + 1),
          },
        });
      }
      return new Response(video, { headers: { "Content-Type": "video/webm", "Content-Length": String(video.length) } });
    }
    if (url.pathname.endsWith(".webp")) {
      if (url.pathname === "/projects/slow.webp") assert.equal(options?.signal, undefined, "cold image requests must not be aborted");
      return new Response(url.pathname, { headers: { "Content-Type": "image/webp" } });
    }
    if (["/", "/resume", "/blog"].includes(url.pathname)) {
      return new Response('<script src="/_next/static/chunks/app.js"></script>', { headers: { "Content-Type": "text/html" } });
    }
    return new Response(url.pathname);
  }
  const cacheStorage = {
    keys: async () => [...stores.keys()],
    delete: async name => stores.delete(name),
    open: async name => {
      if (!stores.has(name)) stores.set(name, new Map());
      const store = stores.get(name);
      return {
        match: async request => store.get(href(request))?.clone(),
        put: async (request, response) => store.set(href(request), response.clone()),
        keys: async () => [...store.keys()].map(url => new Request(url)),
        delete: async request => store.delete(href(request)),
        add: async request => store.set(href(request), (await fetchMock(request)).clone()),
        addAll: async requests => {
          const items = await Promise.all(requests.map(async request => [href(request), await fetchMock(request)]));
          for (const [key, response] of items) store.set(key, response.clone());
        },
      };
    },
  };
  let claimed = false;
  let skipped = false;
  const self = {
    location: { origin },
    addEventListener: (name, callback) => handlers.set(name, callback),
    clients: { claim: async () => { claimed = true; } },
    skipWaiting: async () => { skipped = true; },
  };
  vm.runInNewContext(workerSource, {
    self, caches: cacheStorage, Request: RequestMock, Response, Headers, URL, AbortController,
    fetch: fetchMock, setTimeout, clearTimeout, console,
  });
  function lifecycle(name, extra = {}) {
    let promise;
    handlers.get(name)({ ...extra, waitUntil(value) { promise = value; } });
    return promise;
  }
  function request(path, { mode = "cors", headers = {}, destination = "", method = "GET" } = {}) {
    let response;
    let background;
    handlers.get("fetch")({
      request: { url: href(path), mode, headers: new Headers(headers), method, destination },
      respondWith(value) { response = value; },
      waitUntil(value) { background = value; },
    });
    if (!response) return undefined;
    return response.then(async result => { await background; return result; });
  }
  return {
    lifecycle, request, stores, downloads,
    setOnline: value => { online = value; },
    failCore: () => { fail = true; },
    setPdf: value => { currentPdf = value; },
    get claimed() { return claimed; },
    get skipped() { return skipped; },
  };
}

test("installs essentials and hashed shell assets without downloading videos", async () => {
  const h = harness();
  await h.lifecycle("install");
  assert.ok(h.downloads.includes("/sahil-resume.pdf"));
  assert.ok(h.downloads.includes("/pwa/offline.html"));
  assert.ok(h.downloads.includes("/_next/static/chunks/app.js"));
  assert.ok(h.downloads.includes("/projects/previews/travel-book.webp"));
  assert.ok(h.downloads.includes("/badges/google/4270333.webp"));
  assert.ok(!h.downloads.some(path => path.startsWith("/videos/")));
  let status;
  await h.lifecycle("message", { data: { type: "PWA_STATUS" }, ports: [{ postMessage: value => { status = value; } }] });
  assert.equal(status.ready, true);
});

test("does not claim offline availability if the PDF cannot be cached", async () => {
  const h = harness();
  h.failCore();
  await assert.rejects(h.lifecycle("install"));
  assert.equal(h.skipped, false);
});

test("serves offline fallback and full or ranged cached PDF; handles invalid ranges", async () => {
  const h = harness();
  await h.lifecycle("install");
  h.setOnline(false);
  assert.equal(await (await h.request("/resume", { mode: "navigate" })).text(), "/pwa/offline.html");
  assert.equal(await (await h.request("/unvisited", { mode: "navigate" })).text(), "/pwa/offline.html");
  assert.match(await (await h.request("/", { mode: "navigate" })).text(), /app.js/);
  assert.deepEqual(new Uint8Array(await (await h.request("/sahil-resume.pdf")).arrayBuffer()), pdf);
  const partial = await h.request("/sahil-resume.pdf", { headers: { Range: "bytes=0-3" } });
  assert.equal(partial.status, 206);
  assert.equal(partial.headers.get("content-range"), "bytes 0-3/8");
  assert.deepEqual(new Uint8Array(await partial.arrayBuffer()), pdf.slice(0, 4));
  const suffix = await h.request("/sahil-resume.pdf", { headers: { Range: "bytes=-2" } });
  assert.deepEqual(new Uint8Array(await suffix.arrayBuffer()), pdf.slice(-2));
  assert.equal((await h.request("/sahil-resume.pdf", { headers: { Range: "bytes=99-" } })).status, 416);
});

test("refreshes full resume online; retains it for later offline use", async () => {
  const h = harness();
  await h.lifecycle("install");
  const updated = new Uint8Array([37, 80, 68, 70, 45, 50]);
  h.setPdf(updated);
  assert.deepEqual(new Uint8Array(await (await h.request("/sahil-resume.pdf")).arrayBuffer()), updated);
  h.setOnline(false);
  assert.deepEqual(new Uint8Array(await (await h.request("/sahil-resume.pdf")).arrayBuffer()), updated);
});

test("bypasses external assets, APIs, RSC requests, unrelated ranges and mutations", () => {
  const h = harness();
  assert.equal(h.request("https://example.com/script.js"), undefined);
  assert.equal(h.request("/api/data"), undefined);
  assert.equal(h.request("/?_rsc=123", { headers: { RSC: "1" } }), undefined);
  assert.equal(h.request("/unrelated.bin", { headers: { Range: "bytes=0-100" } }), undefined);
  assert.equal(h.request("/resume", { method: "POST" }), undefined);
});

test("auto-activates after installation and removes only outdated app caches", async () => {
  const h = harness();
  await h.lifecycle("install");
  h.stores.set("dev-by-sahil-pwa-old-core", new Map());
  h.stores.set("unrelated", new Map());
  assert.equal(h.skipped, true);
  await h.lifecycle("activate");
  assert.equal(h.claimed, true);
  assert.equal(h.stores.has("dev-by-sahil-pwa-old-core"), false);
  assert.equal(h.stores.has("unrelated"), true);
});

test("prewarmed images are served immediately from cache even while online or offline", async () => {
  const h = harness();
  await h.lifecycle("install");
  const url = "/projects/previews/travel-book.webp";
  const requestsBefore = h.downloads.length;
  assert.equal(await (await h.request(url, { destination: "image" })).text(), url);
  assert.equal(h.downloads.length, requestsBefore);
  h.setOnline(false);
  assert.equal(await (await h.request("/badges/google/4270333.webp", { destination: "image" })).text(), "/badges/google/4270333.webp");
});

test("cold images do not time out and are cached for subsequent visits", async () => {
  const h = harness();
  await h.lifecycle("install");
  const path = "/projects/slow.webp";
  const first = await h.request(path, { destination: "image" });
  assert.equal(first.status, 200);
  assert.equal(await first.text(), path);
  h.setOnline(false);
  assert.equal(await (await h.request(path, { destination: "image" })).text(), path);
  assert.equal(h.downloads.filter(url => url === path).length, 1);
});

test("full video ranges are streamed and cached; cached ranges work offline", async () => {
  const h = harness();
  await h.lifecycle("install");
  const first = await h.request(videoPath, { headers: { Range: "bytes=0-" }, destination: "video" });
  assert.equal(first.status, 206);
  assert.deepEqual(new Uint8Array(await first.arrayBuffer()), video);
  h.setOnline(false);
  const second = await h.request(videoPath, { headers: { Range: "bytes=2-4" }, destination: "video" });
  assert.equal(second.status, 206);
  assert.equal(second.headers.get("content-type"), "video/webm");
  assert.equal(second.headers.get("content-range"), "bytes 2-4/8");
  assert.deepEqual(new Uint8Array(await second.arrayBuffer()), video.slice(2, 5));
  assert.deepEqual(new Uint8Array(await (await h.request(videoPath, { destination: "video" })).arrayBuffer()), video);
  assert.equal(h.downloads.filter(url => url === videoPath).length, 1);
});

test("incomplete video ranges are passed through and never cached as complete clips", async () => {
  const h = harness();
  await h.lifecycle("install");
  const initial = await h.request(videoPath, { headers: { Range: "bytes=0-2" }, destination: "video" });
  assert.equal(initial.status, 206);
  assert.deepEqual(new Uint8Array(await initial.arrayBuffer()), video.slice(0, 3));
  h.setOnline(false);
  assert.equal((await h.request(videoPath, { destination: "video" })).status, 503);
});
