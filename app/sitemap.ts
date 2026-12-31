import type { MetadataRoute } from "next";
import { guidesData } from "@/data/guides";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/projects",
    "/blogs",
    "/review",
    "/contact",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/blogs" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/services" || route === "/projects" ? 0.9 : 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = guidesData.map((post) => ({
    url: `${baseUrl}/blogs/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticEntries, ...blogEntries];
}
