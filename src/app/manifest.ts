import type { MetadataRoute } from "next";
import { DATA } from "@/data/resume";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Dev by Sahil | Portfolio & Resume",
    short_name: "Dev by Sahil",
    description: DATA.description,
    lang: "en-IN",
    start_url: "/resume",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    categories: ["business", "productivity", "education"],
    icons: [
      { src: "/pwa/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/pwa/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/pwa/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Resume", short_name: "Resume", url: "/resume" },
      { name: "Portfolio", short_name: "Portfolio", url: "/" },
      { name: "Technical articles", short_name: "Articles", url: "/blog" },
    ],
  };
}
