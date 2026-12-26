import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const outputDir = path.resolve("public/videos");
const rawDir = path.join(outputDir, ".raw");
const ffmpegPath = path.join(
  process.env.LOCALAPPDATA ?? "",
  "ms-playwright",
  "ffmpeg-1013",
  "ffmpeg-win64.exe"
);

const projects = [
  { slug: "travel-book", url: "https://travelbook.devbysahil.com/" },
  { slug: "stock-market-portfolio-tracker", url: "https://portfoliotrack.devbysahil.com/" },
  { slug: "article-app", url: "https://article.devbysahil.com/" },
  { slug: "eld-trip-planner", url: "https://eld.devbysahil.com/" },
  { slug: "rajasthan-leap", url: "https://job-portal-frontend-ju4r.vercel.app/" },
  { slug: "ai-fitness-coach", url: "https://fitness.devbysahil.com/" },
  { slug: "movie-recommendation-system", url: "http://127.0.0.1:8506", local: true },
  { slug: "crop-recommendation-system", url: "http://127.0.0.1:8505", local: true },
  { slug: "codezilla-club", url: "https://codezilla.devbysahil.com/" },
];
const selectedProjects = process.env.CAPTURE_ONLY
  ? projects.filter(({ slug }) => slug === process.env.CAPTURE_ONLY)
  : projects;

const pause = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function bodyText(page) {
  return (await page.locator("body").innerText().catch(() => "")).trim();
}

async function addCursor(page) {
  await page.evaluate(() => {
    const cursor = document.createElement("div");
    cursor.id = "showcase-cursor";
    cursor.style.cssText = [
      "position:fixed",
      "left:0",
      "top:0",
      "width:16px",
      "height:16px",
      "border:2px solid #111",
      "border-radius:50%",
      "background:#fff",
      "box-shadow:0 2px 10px rgba(0,0,0,.35)",
      "pointer-events:none",
      "z-index:2147483647",
      "transform:translate(-50%,-50%)",
      "transition:left 120ms ease-out,top 120ms ease-out",
    ].join(";");
    document.body.append(cursor);
  });
}

async function moveCursor(page, x, y) {
  await page.mouse.move(x, y, { steps: 18 });
  await page.evaluate(({ nextX, nextY }) => {
    const cursor = document.getElementById("showcase-cursor");
    if (cursor) {
      cursor.style.left = `${nextX}px`;
      cursor.style.top = `${nextY}px`;
    }
  }, { nextX: x, nextY: y });
}

async function zoom(page, scale) {
  await page.evaluate((nextScale) => {
    document.documentElement.style.transformOrigin = "50% 0";
    document.documentElement.style.transition = "transform 700ms cubic-bezier(.2,.8,.2,1)";
    document.documentElement.style.transform = `scale(${nextScale})`;
  }, scale);
  await pause(850);
}

async function wakeStreamlit(page) {
  const wakeButton = page.getByRole("button", { name: /get this app back up/i });
  if (await wakeButton.isVisible().catch(() => false)) {
    await wakeButton.click();
    await pause(30000);
  }
}

async function waitForReady(page, project) {
  await page.goto(project.url, { waitUntil: "domcontentloaded", timeout: 45000 });
  await pause(project.local ? 2500 : 5000);
  if (project.local) {
    if (project.slug === "crop-recommendation-system") {
      await page.getByRole("button", { name: /predict crop/i }).waitFor({ state: "visible", timeout: 30000 });
    } else {
      await page.getByText("Movies Catalog", { exact: true }).waitFor({ state: "visible", timeout: 30000 });
    }
  } else {
    await page.waitForFunction(() => (document.body?.innerText?.trim().length ?? 0) > 200, null, { timeout: 20000 }).catch(() => {});
  }
  const text = await bodyText(page);
  if (/Zzzz|gone to sleep|This will take just a sec/i.test(text)) {
    await wakeStreamlit(page);
  }
  const finalText = await bodyText(page);
  if (finalText.length < 80 || /Zzzz|gone to sleep|This will take just a sec/i.test(finalText)) {
    throw new Error(`usable UI not available: ${finalText.slice(0, 120)}`);
  }
}

async function setCaptureRoutes(context, project) {
  if (project.slug !== "article-app") return;
  await context.route("**/api/articles**", async (route) => {
    if (route.request().method() !== "GET") {
      await route.continue();
      return;
    }
    const articles = [
      {
        _id: "portfolio-capture-1",
        title: "How I Built Travel-Book",
        content: "# How I Built Travel-Book\n\nA practical look at building a full-stack travel journal with React, Node.js, MongoDB, and cloud deployment.",
        excerpt: "A practical look at building a full-stack travel journal with React, Node.js, MongoDB, and cloud deployment.",
        slug: "how-i-built-travel-book",
        author: { _id: "sahil", name: "Sahil", username: "sahilll94" },
        status: "published",
        visibility: "public",
        featuredImage: null,
        tags: ["React", "Node.js", "MongoDB"],
        publishedAt: "2026-09-27T10:00:00Z",
        updatedAt: "2026-09-27T10:00:00Z",
        createdAt: "2026-09-27T10:00:00Z",
      },
      {
        _id: "portfolio-capture-2",
        title: "Designing Reliable Developer Tools",
        content: "# Designing Reliable Developer Tools\n\nNotes on building focused developer experiences with clean interfaces, thoughtful workflows, and practical engineering decisions.",
        excerpt: "Notes on building focused developer experiences with clean interfaces and practical engineering decisions.",
        slug: "designing-reliable-developer-tools",
        author: { _id: "sahil", name: "Sahil", username: "sahilll94" },
        status: "published",
        visibility: "public",
        featuredImage: null,
        tags: ["Engineering", "Product", "UI/UX"],
        publishedAt: "2026-08-14T10:00:00Z",
        updatedAt: "2026-08-14T10:00:00Z",
        createdAt: "2026-08-14T10:00:00Z",
      },
    ];
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: true, data: articles, meta: { page: 1, limit: 20, total: articles.length } }),
    });
  });
}

async function interactWithLocalDemo(page, project) {
  if (project.slug === "crop-recommendation-system") {
    const values = [
      ["Nitrogen (N)", "90"],
      ["Phosphorus (P)", "42"],
      ["Potassium (K)", "43"],
      ["Temperature (°C)", "26"],
      ["Humidity (%)", "80"],
      ["pH Level", "6.5"],
      ["Rainfall (mm)", "200"],
    ];
    for (const [label, value] of values) {
      const input = page.getByLabel(label, { exact: true });
      if (await input.count()) {
        await input.fill(value);
      }
    }
    const predict = page.getByRole("button", { name: /predict crop/i });
    if (await predict.count()) {
      await predict.click();
      await pause(1400);
    }
  }

  if (project.slug === "movie-recommendation-system") {
    const search = page.getByLabel(/search by movie title/i);
    if (await search.count()) {
      await search.fill("Inception");
      await pause(1000);
    }
  }
}

function runFfmpeg(args) {
  return new Promise((resolve, reject) => {
    const process = spawn(ffmpegPath, args, { windowsHide: true });
    let stderr = "";
    process.stderr.on("data", (chunk) => { stderr += chunk.toString(); });
    process.on("error", reject);
    process.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited with ${code}: ${stderr.slice(-500)}`));
    });
  });
}

async function recordProject(browser, project) {
  const context = await browser.newContext({
    viewport: { width: 960, height: 540 },
    deviceScaleFactor: 1,
    recordVideo: { dir: rawDir, size: { width: 960, height: 540 } },
  });
  const page = await context.newPage();
  const video = page.video();
  const recordingStarted = Date.now();
  let rawPath;

  try {
    await setCaptureRoutes(context, project);
    await waitForReady(page, project);
    const clipStart = Math.max(0, (Date.now() - recordingStarted) / 1000 - 0.15);
    await addCursor(page);
    await moveCursor(page, 180, 155);
    await pause(700);
    if (project.local) {
      await moveCursor(page, 470, 260);
      await pause(900);
      await moveCursor(page, 730, 410);
      await pause(900);
      await moveCursor(page, 560, 480);
      await pause(900);
    } else {
      await zoom(page, 1.045);
      await moveCursor(page, 470, 230);
      await pause(700);
      await zoom(page, 1);
      await page.mouse.wheel(0, 360);
      await pause(1000);
      await moveCursor(page, 730, 320);
      await zoom(page, 1.035);
      await pause(700);
      await zoom(page, 1);
      await page.mouse.wheel(0, 420);
      await pause(900);
      await moveCursor(page, 560, 420);
      await pause(700);
    }
    await context.close();
    rawPath = await video.path();
    const targetPath = path.join(outputDir, `${project.slug}.webm`);
    await runFfmpeg([
      "-y",
      "-ss",
      clipStart.toFixed(3),
      "-i",
      rawPath,
      "-t",
      "12",
      "-an",
      "-c:v",
      "libvpx-vp9",
      "-crf",
      "32",
      "-b:v",
      "0",
      "-deadline",
      "good",
      "-cpu-used",
      "5",
      "-pix_fmt",
      "yuv420p",
      targetPath,
    ]);
    await fs.rm(rawPath, { force: true });
    return targetPath;
  } catch (error) {
    await context.close().catch(() => {});
    if (rawPath) await fs.rm(rawPath, { force: true }).catch(() => {});
    throw error;
  }
}

await fs.mkdir(outputDir, { recursive: true });
await fs.mkdir(rawDir, { recursive: true });
await fs.access(ffmpegPath);
const browser = await chromium.launch({ headless: true });
const results = [];

try {
  for (const project of selectedProjects) {
    try {
      const targetPath = await recordProject(browser, project);
      const stats = await fs.stat(targetPath);
      results.push({ slug: project.slug, status: "ok", bytes: stats.size });
    } catch (error) {
      results.push({ slug: project.slug, status: "skipped", error: error instanceof Error ? error.message : String(error) });
    }
  }
} finally {
  await browser.close();
  await fs.rm(rawDir, { recursive: true, force: true });
}

console.log(JSON.stringify(results, null, 2));
