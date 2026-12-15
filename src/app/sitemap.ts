import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projectIds } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...projectIds.map(id => ({ url: `${site.url}/projects/${id}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
