import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { projects } from "@/data/projects";
import { getPublishedNotes } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about", "/work", "/experience", "/notes", "/contact", "/connect"].map(
    (path) => ({
      url: absoluteUrl(path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
    }),
  );
  const work = projects.map((p) => ({
    url: absoluteUrl(`/work/${p.slug}`),
    changeFrequency: "yearly" as const,
    priority: 0.8,
  }));
  const notes = getPublishedNotes().map((n) => ({
    url: absoluteUrl(`/notes/${n.slug}`),
    lastModified: n.date,
    priority: 0.6,
  }));
  return [...pages, ...work, ...notes];
}
