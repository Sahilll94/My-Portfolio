import { allPosts } from "content-collections";
import type { MetadataRoute } from "next";
import { DATA } from "@/data/resume";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: DATA.url,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${DATA.url}/blog`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${DATA.url}/resume`,
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];

  const articleRoutes: MetadataRoute.Sitemap = allPosts.map((post) => {
    const slug = post._meta.path.replace(/\.mdx$/, "");

    return {
      url: `${DATA.url}/blog/${slug}`,
      lastModified: new Date(post.updatedAt ?? post.publishedAt),
      changeFrequency: "yearly",
      priority: 0.7,
    };
  });

  return [...staticRoutes, ...articleRoutes];
}
