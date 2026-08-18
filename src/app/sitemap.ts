import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

const routes = ["/", "/projetos", "/servicos", "/sobre", "/contato"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
