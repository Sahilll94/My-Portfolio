import { readFile, readdir, stat, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const template = await readFile(new URL("./service-worker.js", import.meta.url), "utf8");
const publicDir = fileURLToPath(new URL("../public/", import.meta.url));
// Only prewarm small existing optimized images, with a strict total byte budget.
// Full-size original PNGs and videos are intentionally excluded.
const previewImages = [];
let totalBytes = 0;
const maxBytes = 1024 * 1024;
for (const folder of ["projects/previews", "projects", "badges/google", "achievements"]) {
  const dir = join(publicDir, folder);
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); }
  catch (error) {
    if (error.code === "ENOENT") continue;
    throw error;
  }
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    if (!entry.isFile() || !/\.(?:webp|svg)$/i.test(entry.name)) continue;
    // The projects root includes legacy illustrations: only current small variants.
    if (folder === "projects" && !/\.webp$|^sa-.*\.svg$/i.test(entry.name)) continue;
    const { size } = await stat(join(dir, entry.name));
    if (size > 100 * 1024 || totalBytes + size > maxBytes) continue;
    previewImages.push("/" + folder + "/" + encodeURIComponent(entry.name));
    totalBytes += size;
  }
}

// Change cache namespaces on each production build, not just service worker edits.
const version = createHash("sha256")
  .update(template)
  .update(process.env.VERCEL_GIT_COMMIT_SHA || "")
  .update(String(Date.now()))
  .digest("hex")
  .slice(0, 16);

await writeFile(
  new URL("../public/sw.js", import.meta.url),
  template
    .replace("__PWA_BUILD_VERSION__", version)
    .replace("/*__PWA_PREVIEW_IMAGES__*/ []", JSON.stringify(previewImages)),
);
console.log(`PWA: ${previewImages.length} small previews (${Math.round(totalBytes / 1024)} KiB)`);
