import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.brand.domain,
      lastModified: "2026-12-12",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
