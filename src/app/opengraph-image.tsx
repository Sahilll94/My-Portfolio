import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { DATA } from "@/data/resume";

export const runtime = "nodejs";

export const alt = `${DATA.name} - Software Development Engineer`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const toBase64 = (bytes: Uint8Array) => {
  const chunkSize = 0x8000;
  let binary = "";

  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize));
  }

  return btoa(binary);
};

const loadAvatar = async () => {
  const relativePath = "profile_photo_clean.png";
  const candidatePaths = [
    join(process.cwd(), "public", relativePath),
    join(process.cwd(), "portfolio", "public", relativePath),
  ];
  let asset: Uint8Array | null = null;

  for (const filePath of candidatePaths) {
    try {
      asset = await readFile(filePath);
      break;
    } catch {
    }
  }

  if (!asset) {
    throw new Error(`Unable to load avatar asset: ${relativePath}`);
  }

  const mimeType = relativePath.toLowerCase().endsWith(".webp") ? "image/webp" : "image/png";
  return `data:${mimeType};base64,${toBase64(asset)}`;
};

export default async function Image() {
  try {
    const avatar = await loadAvatar();

    return new ImageResponse(
      (
        <div
          style={{
            display: "flex",
            position: "relative",
            width: "100%",
            height: "100%",
            overflow: "hidden",
            background: "#ffffff",
            color: "#111827",
            fontFamily: "Arial, sans-serif",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 28,
              display: "flex",
              border: "1px solid #e5e7eb",
              borderRadius: 22,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 82,
              top: 74,
              display: "flex",
              flexDirection: "column",
              width: 690,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                color: "#64748b",
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.15em",
              }}
            >
              DEV BY SAHIL
              <span style={{ color: "#cbd5e1" }}>/</span>
              PORTFOLIO
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 56,
                fontSize: 82,
                fontWeight: 800,
                letterSpacing: "-0.06em",
                lineHeight: 1,
              }}
            >
              {DATA.name}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 24,
                color: "#1f2937",
                fontSize: 31,
                fontWeight: 600,
                lineHeight: 1.2,
              }}
            >
              Software Development Engineer
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 22,
                color: "#64748b",
                fontSize: 23,
                lineHeight: 1.45,
              }}
            >
              {DATA.description}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                marginTop: 42,
                color: "#111827",
                fontSize: 21,
                fontWeight: 600,
              }}
            >
              <span
                style={{
                  display: "flex",
                  width: 42,
                  height: 2,
                  background: "#111827",
                }}
              />
              devbysahil.com
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              right: 108,
              top: 112,
              display: "flex",
              width: 300,
              height: 300,
              border: "1px solid #dbe3ec",
              borderRadius: 9999,
              background: "#f8fafc",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 55,
              bottom: -2,
              display: "flex",
              width: 405,
              height: 570,
              alignItems: "flex-end",
              justifyContent: "center",
              filter: "drop-shadow(0 18px 24px rgba(15, 23, 42, 0.16))",
            }}
          >
            <img
              src={avatar}
              alt={DATA.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                objectPosition: "bottom center",
              }}
            />
          </div>
        </div>
      ),
      size,
    );
  } catch (error) {
    console.error("Error generating OpenGraph image:", error);
    return new Response(
      `Failed to generate image: ${error instanceof Error ? error.message : "Unknown error"}`,
      { status: 500 },
    );
  }
}
