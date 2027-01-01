import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const origin = "https://devbysahil.com";
const workerSource = await readFile(new URL("./service-worker.js", import.meta.url), "utf8");
const pdf = new Uint8Array([37, 80, 68, 70, 45, 49, 46, 55]);
const href = input => new URL(typeof input === "string" ? input : input.url, origin).href;

function harness() {
  const handlers = new Map();
  const stores = new Map();
  let online = true;
  let fail = false;
  let currentPdf = pdf;
  const downloads = [];
  const RequestMock = function(input, options) { return new Request(href(input), options); };
  async function fetchMock(input) {
    const url = new URL(href(input));
    downloads.push(url.pathname);
    if (!online || (fail && url.pathname === "/sahil-resume.pdf")) throw new Error("offline");
    if (url.pathname === "/sahil-resume.pdf") return new Response(currentPdf, { headers: { "Content-Type": "application/pdf" } });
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
    self, caches: cacheStorage, Request: RequestMock, Response, URL, AbortController,
    fetch: fetchMock, setTimeout, clearTimeout, console,
  });
  function lifecycle(name, extra = {}) {
    let promise;
    handlers.get(name)({ ...extra, waitUntil(value) { promise = value; } });
    return promise;
  }
  function request(path, { mode = "cors", headers = {}, destination = "", method = "GET" } = {}) {
    let response;
    handlers.get("fetch")({
      request: { url: href(path), mode, headers: new Headers(headers), method, destination },
      respondWith(value) { response = value; },
    });
    return response;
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
  assert.ok(!h.downloads.some(path => path.startsWith("/videos/")));
  let status;
  await h.lifecycle("message", { data: { type: "PWA_STATUS" }, ports: [{ postMessage: value => { status = value; } }] });
  assert.equal(status.ready, true);
});

test("does not claim offline availability if the PDF cannot be cached", async () => {
  const h = harness();
  h.failCore();
  await assert.rejects(h.lifecycle("install"));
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

test("bypasses external assets, APIs, RSC requests, partial videos and mutations", () => {
  const h = harness();
  assert.equal(h.request("https://example.com/script.js"), undefined);
  assert.equal(h.request("/api/data"), undefined);
  assert.equal(h.request("/?_rsc=123", { headers: { RSC: "1" } }), undefined);
  assert.equal(h.request("/videos/demo.webm", { headers: { Range: "bytes=0-100" } }), undefined);
  assert.equal(h.request("/resume", { method: "POST" }), undefined);
});

test("activation removes only outdated app caches; updates require an explicit message", async () => {
  const h = harness();
  await h.lifecycle("install");
  h.stores.set("dev-by-sahil-pwa-old-core", new Map());
  h.stores.set("unrelated", new Map());
  assert.equal(h.skipped, false);
  await h.lifecycle("activate");
  assert.equal(h.claimed, true);
  assert.equal(h.stores.has("dev-by-sahil-pwa-old-core"), false);
  assert.equal(h.stores.has("unrelated"), true);
  await h.lifecycle("message", { data: { type: "SKIP_WAITING" } });
  assert.equal(h.skipped, true);
});
