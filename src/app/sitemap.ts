import type { MetadataRoute } from "next";
import { publishedProjects } from "@/content/projects";
import { absoluteUrl } from "@/lib/seo";

const routes = ["/", "/projetos", "/servicos", "/sobre", "/contato"];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = routes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "/" ? 1 : 0.7,
  }));

  const projectEntries = publishedProjects.map((project) => ({
    url: absoluteUrl(`/projetos/${project.slug}`),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticEntries, ...projectEntries];
}
