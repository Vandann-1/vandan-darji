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
    "/guides",
    "/review",
    "/contact",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/guides" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/services" || route === "/projects" ? 0.9 : 0.8,
  }));

  const guideEntries: MetadataRoute.Sitemap = guidesData.map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: new Date(guide.updatedAt),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticEntries, ...guideEntries];
}
