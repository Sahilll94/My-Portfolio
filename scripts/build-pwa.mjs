import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const template = await readFile(new URL("./service-worker.js", import.meta.url), "utf8");
// Change cache namespaces on each production build, not just service worker edits.
const version = createHash("sha256")
  .update(template)
  .update(process.env.VERCEL_GIT_COMMIT_SHA || "")
  .update(String(Date.now()))
  .digest("hex")
  .slice(0, 16);

await writeFile(
  new URL("../public/sw.js", import.meta.url),
  template.replace("__PWA_BUILD_VERSION__", version),
);
